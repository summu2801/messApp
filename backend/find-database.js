// Script to find which database contains your data
require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mess_management';

async function findDatabase() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    
    // Connect without specifying database name
    const baseUri = MONGODB_URI.split('/?')[0]; // Remove query params
    const adminUri = baseUri.replace(/\/[^/]+$/, '/admin'); // Connect to admin database
    
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Get all databases
    const adminDb = mongoose.connection.db.admin();
    const { databases } = await adminDb.listDatabases();
    
    console.log('='.repeat(80));
    console.log('📚 ALL DATABASES IN YOUR CLUSTER');
    console.log('='.repeat(80));
    console.log('');

    for (const dbInfo of databases) {
      const dbName = dbInfo.name;
      
      // Skip system databases
      if (['admin', 'local', 'config'].includes(dbName)) {
        continue;
      }

      console.log(`\n📁 Database: ${dbName}`);
      console.log(`   Size: ${(dbInfo.sizeOnDisk / 1024 / 1024).toFixed(2)} MB`);
      console.log('-'.repeat(80));

      try {
        // Switch to this database
        const db = mongoose.connection.useDb(dbName);
        const collections = await db.listCollections().toArray();
        
        console.log(`   Collections (${collections.length}):`);
        
        for (const coll of collections) {
          const collectionName = coll.name;
          const count = await db.collection(collectionName).countDocuments();
          
          console.log(`   - ${collectionName}: ${count} documents`);
          
          // Show sample data for important collections
          if (collectionName === 'students' || collectionName === 'tempregistrations' || collectionName === 'munshis') {
            const sample = await db.collection(collectionName).findOne({});
            if (sample) {
              console.log(`     ✅ Found data! Sample: ${JSON.stringify(sample).substring(0, 100)}...`);
            }
          }
        }
      } catch (err) {
        console.log(`   ⚠️  Error accessing database: ${err.message}`);
      }
    }

    console.log('\n' + '='.repeat(80));
    console.log('💡 TIP: Look for databases with "students" or "tempregistrations" collections');
    console.log('='.repeat(80));

    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB');
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
}

findDatabase();
