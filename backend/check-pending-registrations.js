// Check for pending registrations (OTP not verified)
require('dotenv').config();
const mongoose = require('mongoose');
const TempRegistration = require('./models/TempRegistration');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mess_management';

async function checkPendingRegistrations() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    const email = process.argv[2];
    
    if (email) {
      const normalizedEmail = email.toLowerCase().trim();
      console.log(`Checking for pending registration with email: ${normalizedEmail}\n`);

      const tempReg = await TempRegistration.findOne({ email: normalizedEmail });

      if (tempReg) {
        console.log('✅ Pending registration found!\n');
        console.log('Details:');
        console.log('  Name:', tempReg.name);
        console.log('  Email:', tempReg.email);
        console.log('  Roll Number:', tempReg.rollNo);
        console.log('  Hostel:', tempReg.hostelNo);
        console.log('  Room:', tempReg.roomNo);
        console.log('  Phone:', tempReg.phoneNo);
        console.log('  OTP:', tempReg.otp);
        console.log('  OTP Expires:', tempReg.otpExpires);
        console.log('  Created:', tempReg.createdAt);
        
        const now = new Date();
        const isExpired = tempReg.otpExpires < now;
        
        if (isExpired) {
          console.log('\n⚠️  OTP has EXPIRED!');
          console.log('   You need to register again.');
        } else {
          const minutesLeft = Math.floor((tempReg.otpExpires - now) / 1000 / 60);
          console.log(`\n✅ OTP is still valid! (${minutesLeft} minutes remaining)`);
          console.log('\n📧 To complete registration:');
          console.log('   1. Go to registration page');
          console.log('   2. Enter OTP:', tempReg.otp);
          console.log('   3. Complete verification');
        }
      } else {
        console.log('❌ No pending registration found.\n');
        console.log('This means:');
        console.log('  - Registration was never started, OR');
        console.log('  - OTP was already verified (but student creation failed), OR');
        console.log('  - Registration expired and was cleaned up');
      }
    } else {
      console.log('Checking all pending registrations...\n');
      
      const allPending = await TempRegistration.find({});
      console.log(`Total pending registrations: ${allPending.length}\n`);
      
      if (allPending.length > 0) {
        console.log('Pending Registrations:');
        allPending.forEach((reg, index) => {
          const now = new Date();
          const isExpired = reg.otpExpires < now;
          const status = isExpired ? '❌ EXPIRED' : '✅ ACTIVE';
          console.log(`\n${index + 1}. ${reg.name} (${reg.email})`);
          console.log(`   Status: ${status}`);
          console.log(`   OTP: ${reg.otp}`);
          console.log(`   Expires: ${reg.otpExpires}`);
        });
      } else {
        console.log('No pending registrations found.');
      }
    }

    await mongoose.disconnect();
    console.log('\n✅ Disconnected from MongoDB');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

checkPendingRegistrations();
