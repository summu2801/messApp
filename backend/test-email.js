// Test email configuration
require('dotenv').config();
const nodemailer = require('nodemailer');

console.log('=== Testing Email Configuration ===\n');
console.log('EMAIL_USER:', process.env.EMAIL_USER || 'NOT SET');
console.log('EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD ? '***SET***' : 'NOT SET');
console.log('');

if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD) {
  console.error('❌ ERROR: EMAIL_USER or EMAIL_PASSWORD is not set in .env file');
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 20000
});

async function testEmail() {
  try {
    console.log('Step 1: Verifying transporter connection...');
    await transporter.verify();
    console.log('✅ Transporter verified successfully!\n');

    console.log('Step 2: Sending test email...');
    const info = await transporter.sendMail({
      from: `"NITJ Mess Portal" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Send to yourself for testing
      subject: 'Test Email - NITJ Mess Portal',
      text: 'This is a test email from NITJ Mess Portal. If you receive this, your email configuration is working correctly!',
      html: '<h1>Test Email</h1><p>This is a test email from NITJ Mess Portal. If you receive this, your email configuration is working correctly!</p>'
    });

    console.log('✅ Test email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
    console.log('\n📧 Check your inbox at:', process.env.EMAIL_USER);
    console.log('\n✅ Email configuration is working correctly!');
    
  } catch (error) {
    console.error('\n❌ Email test failed!\n');
    console.error('Error Message:', error.message);
    console.error('Error Code:', error.code);
    
    if (error.response) {
      console.error('Error Response:', error.response);
    }
    
    if (error.code === 'EAUTH') {
      console.error('\n🔧 SOLUTION:');
      console.error('1. Make sure you are using a Gmail App Password, not your regular password');
      console.error('2. Enable 2-Step Verification on your Gmail account');
      console.error('3. Generate a new App Password:');
      console.error('   - Go to: https://myaccount.google.com/apppasswords');
      console.error('   - Select "Mail" and "Other (Custom name)"');
      console.error('   - Enter "NITJ Mess Portal" as the name');
      console.error('   - Copy the 16-character password');
      console.error('   - Update EMAIL_PASSWORD in your .env file');
    } else if (error.code === 'ECONNECTION') {
      console.error('\n🔧 SOLUTION:');
      console.error('1. Check your internet connection');
      console.error('2. Make sure port 465 is not blocked by firewall');
      console.error('3. Try again in a few minutes');
    } else {
      console.error('\n🔧 SOLUTION:');
      console.error('Check the error details above and verify your email configuration.');
    }
    
    process.exit(1);
  }
}

testEmail();
