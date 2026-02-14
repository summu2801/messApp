// Script to check if a student exists in the database
require('dotenv').config();
const mongoose = require('mongoose');
const Student = require('./models/Student');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mess_management';

async function checkStudent() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Get email from command line argument or use a test
    const email = process.argv[2];
    
    if (!email) {
      console.log('Usage: node check-student.js <email>');
      console.log('Example: node check-student.js test@nitj.ac.in\n');
      console.log('Listing all students in database:\n');
      
      const allStudents = await Student.find({}).select('name email rollNo isActive createdAt');
      console.log(`Total students: ${allStudents.length}\n`);
      
      if (allStudents.length > 0) {
        console.log('Students in database:');
        allStudents.forEach((student, index) => {
          console.log(`${index + 1}. ${student.name} (${student.email}) - Roll: ${student.rollNo} - Active: ${student.isActive}`);
        });
      } else {
        console.log('No students found in database.');
      }
      
      await mongoose.disconnect();
      return;
    }

    const normalizedEmail = email.toLowerCase().trim();
    console.log(`Checking for student with email: ${normalizedEmail}\n`);

    const student = await Student.findOne({ email: normalizedEmail });

    if (student) {
      console.log('✅ Student found!\n');
      console.log('Details:');
      console.log('  Name:', student.name);
      console.log('  Email:', student.email);
      console.log('  Roll Number:', student.rollNo);
      console.log('  Hostel:', student.hostelNo);
      console.log('  Room:', student.roomNo);
      console.log('  Phone:', student.phoneNo);
      console.log('  Active:', student.isActive);
      console.log('  Created:', student.createdAt);
      console.log('  Has Password:', student.password ? 'YES' : 'NO');
    } else {
      console.log('❌ Student not found!\n');
      console.log('Possible reasons:');
      console.log('  1. Email address is incorrect');
      console.log('  2. Registration was not completed');
      console.log('  3. Email was not normalized correctly');
      console.log('\nChecking for similar emails...');
      
      // Try to find similar emails
      const allStudents = await Student.find({}).select('email name');
      const similarEmails = allStudents.filter(s => 
        s.email.toLowerCase().includes(normalizedEmail.split('@')[0]) ||
        normalizedEmail.split('@')[0].includes(s.email.toLowerCase().split('@')[0])
      );
      
      if (similarEmails.length > 0) {
        console.log('\nSimilar emails found:');
        similarEmails.forEach(s => {
          console.log(`  - ${s.email} (${s.name})`);
        });
      } else {
        console.log('No similar emails found.');
      }
    }

    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkStudent();
