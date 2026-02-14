// Script to view all data in the database
require('dotenv').config();
const mongoose = require('mongoose');
const Student = require('./models/Student');
const TempRegistration = require('./models/TempRegistration');
const Munshi = require('./models/Munshi');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mess_management';

async function viewDatabase() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');
    console.log('='.repeat(80));
    console.log('📊 DATABASE CONTENTS');
    console.log('='.repeat(80));
    console.log('');

    // View all Students
    console.log('👥 STUDENTS TABLE');
    console.log('-'.repeat(80));
    const students = await Student.find({}).sort({ createdAt: -1 });
    console.log(`Total Students: ${students.length}\n`);
    
    if (students.length > 0) {
      students.forEach((student, index) => {
        console.log(`${index + 1}. ${student.name}`);
        console.log(`   📧 Email: ${student.email}`);
        console.log(`   🆔 Roll No: ${student.rollNo}`);
        console.log(`   🏠 Hostel: ${student.hostelNo}`);
        console.log(`   🚪 Room: ${student.roomNo}`);
        console.log(`   📱 Phone: ${student.phoneNo}`);
        console.log(`   ✅ Active: ${student.isActive ? 'Yes' : 'No'}`);
        console.log(`   📅 Created: ${student.createdAt}`);
        console.log(`   🔑 Has Password: ${student.password ? 'Yes' : 'No'}`);
        console.log(`   🆔 ID: ${student._id}`);
        console.log('');
      });
    } else {
      console.log('   No students found in database.\n');
    }

    // View Pending Registrations
    console.log('⏳ PENDING REGISTRATIONS (OTP Not Verified)');
    console.log('-'.repeat(80));
    const pendingRegs = await TempRegistration.find({}).sort({ createdAt: -1 });
    console.log(`Total Pending: ${pendingRegs.length}\n`);
    
    if (pendingRegs.length > 0) {
      pendingRegs.forEach((reg, index) => {
        const now = new Date();
        const isExpired = reg.otpExpires < now;
        const status = isExpired ? '❌ EXPIRED' : '✅ ACTIVE';
        const minutesLeft = isExpired ? 0 : Math.floor((reg.otpExpires - now) / 1000 / 60);
        
        console.log(`${index + 1}. ${reg.name}`);
        console.log(`   📧 Email: ${reg.email}`);
        console.log(`   🆔 Roll No: ${reg.rollNo}`);
        console.log(`   🏠 Hostel: ${reg.hostelNo}`);
        console.log(`   🚪 Room: ${reg.roomNo}`);
        console.log(`   📱 Phone: ${reg.phoneNo}`);
        console.log(`   🔐 OTP: ${reg.otp}`);
        console.log(`   ⏰ Status: ${status}`);
        if (!isExpired) {
          console.log(`   ⏱️  Time Left: ${minutesLeft} minutes`);
        }
        console.log(`   📅 Created: ${reg.createdAt}`);
        console.log(`   ⏰ Expires: ${reg.otpExpires}`);
        console.log('');
      });
    } else {
      console.log('   No pending registrations found.\n');
    }

    // View Munshis
    console.log('👨‍💼 MUNSHIS (Mess Staff)');
    console.log('-'.repeat(80));
    try {
      const munshis = await Munshi.find({}).sort({ createdAt: -1 });
      console.log(`Total Munshis: ${munshis.length}\n`);
      
      if (munshis.length > 0) {
        munshis.forEach((munshi, index) => {
          console.log(`${index + 1}. ${munshi.name}`);
          console.log(`   📧 Email: ${munshi.email}`);
          console.log(`   🏠 Hostel: ${munshi.hostel}`);
          console.log(`   ✅ Active: ${munshi.isActive ? 'Yes' : 'No'}`);
          console.log(`   📅 Created: ${munshi.createdAt}`);
          console.log(`   🆔 ID: ${munshi._id}`);
          console.log('');
        });
      } else {
        console.log('   No munshis found in database.\n');
      }
    } catch (error) {
      console.log('   (Munshi model not available or error)\n');
    }

    // Summary
    console.log('='.repeat(80));
    console.log('📈 SUMMARY');
    console.log('='.repeat(80));
    console.log(`Total Students: ${students.length}`);
    console.log(`Total Pending Registrations: ${pendingRegs.length}`);
    console.log(`Active Students: ${students.filter(s => s.isActive).length}`);
    console.log(`Inactive Students: ${students.filter(s => !s.isActive).length}`);
    console.log('');

    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
}

viewDatabase();
