// Script to view detailed information about a specific student
require('dotenv').config();
const mongoose = require('mongoose');
const Student = require('./models/Student');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mess_management';

async function viewStudentDetails() {
  try {
    const email = process.argv[2];
    
    if (!email) {
      console.log('Usage: node view-student-details.js <email>');
      console.log('Example: node view-student-details.js student@nitj.ac.in\n');
      process.exit(1);
    }

    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const normalizedEmail = email.toLowerCase().trim();
    console.log(`🔍 Searching for student: ${normalizedEmail}\n`);

    const student = await Student.findOne({ email: normalizedEmail });

    if (!student) {
      console.log('❌ Student not found!\n');
      console.log('Trying to find similar emails...\n');
      
      // Try partial match
      const allStudents = await Student.find({});
      const similar = allStudents.filter(s => 
        s.email.toLowerCase().includes(normalizedEmail.split('@')[0]) ||
        normalizedEmail.split('@')[0].includes(s.email.toLowerCase().split('@')[0])
      );
      
      if (similar.length > 0) {
        console.log('Similar emails found:');
        similar.forEach(s => {
          console.log(`  - ${s.email} (${s.name})`);
        });
      }
      
      await mongoose.disconnect();
      return;
    }

    console.log('='.repeat(80));
    console.log('👤 STUDENT DETAILS');
    console.log('='.repeat(80));
    console.log('');
    console.log('📋 BASIC INFORMATION');
    console.log('-'.repeat(80));
    console.log(`Name:           ${student.name}`);
    console.log(`Email:          ${student.email}`);
    console.log(`Roll Number:    ${student.rollNo}`);
    console.log(`Hostel:         ${student.hostelNo}`);
    console.log(`Room Number:    ${student.roomNo}`);
    console.log(`Phone Number:   ${student.phoneNo}`);
    console.log(`Photo URL:      ${student.photo || 'Not set'}`);
    console.log(`QR Code:        ${student.qrCode || 'Not generated'}`);
    console.log('');
    
    console.log('🔐 ACCOUNT STATUS');
    console.log('-'.repeat(80));
    console.log(`Active:         ${student.isActive ? '✅ Yes' : '❌ No'}`);
    console.log(`Has Password:   ${student.password ? '✅ Yes' : '❌ No'}`);
    console.log(`Password Reset Token: ${student.resetPasswordToken ? 'Set' : 'Not set'}`);
    console.log('');
    
    console.log('📅 TIMESTAMPS');
    console.log('-'.repeat(80));
    console.log(`Created At:     ${student.createdAt}`);
    console.log(`Updated At:     ${student.updatedAt || 'N/A'}`);
    console.log('');
    
    console.log('🆔 DATABASE INFO');
    console.log('-'.repeat(80));
    console.log(`MongoDB ID:     ${student._id}`);
    console.log(`Collection:     students`);
    console.log('');

    // Show all fields (including hidden ones)
    console.log('📦 RAW DATA (All Fields)');
    console.log('-'.repeat(80));
    const studentObj = student.toObject();
    // Hide password hash for security
    if (studentObj.password) {
      studentObj.password = '***HIDDEN***';
    }
    console.log(JSON.stringify(studentObj, null, 2));
    console.log('');

    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
  } catch (error) {
    console.error('❌ Error:', error.message);
    console.error(error);
    process.exit(1);
  }
}

viewStudentDetails();
