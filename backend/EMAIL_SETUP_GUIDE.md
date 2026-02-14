# Email Setup Guide - Fixing Gmail Authentication

## Problem
You're seeing the error: **"Failed to send verification email. Please check your email configuration or try again."**

This happens because Gmail requires special authentication for apps to send emails.

## Solution: Set Up Gmail App Password

### Step 1: Enable 2-Step Verification
1. Go to your Google Account: https://myaccount.google.com/
2. Click on **Security** (left sidebar)
3. Under "Signing in to Google", find **2-Step Verification**
4. Click on it and follow the prompts to enable it
   - You'll need to verify your phone number
   - Google will send you a verification code

### Step 2: Generate App Password
1. Go to: https://myaccount.google.com/apppasswords
   - Or navigate: Google Account → Security → 2-Step Verification → App passwords
2. You might need to sign in again
3. Under "Select app", choose **Mail**
4. Under "Select device", choose **Other (Custom name)**
5. Type: **NITJ Mess Portal** (or any name you prefer)
6. Click **Generate**
7. **Copy the 16-character password** that appears (it looks like: `abcd efgh ijkl mnop`)
   - ⚠️ **Important**: Copy it immediately - you won't be able to see it again!

### Step 3: Update Your .env File
1. Open `backend/.env` file
2. Make sure you have:
   ```
   EMAIL_USER=mess.nitj@gmail.com
   EMAIL_PASSWORD=your_16_character_app_password_here
   ```
3. Replace `your_16_character_app_password_here` with the password you copied (remove spaces)
   - Example: If Google gave you `abcd efgh ijkl mnop`, use `abcdefghijklmnop`
4. Save the file

### Step 4: Test Email Configuration
Run this command to test if email is working:

```bash
cd backend
node test-email.js
```

If successful, you'll see:
- ✅ Transporter verified successfully!
- ✅ Test email sent successfully!
- Check your inbox for the test email

If it fails, check the error message and follow the solutions provided.

### Step 5: Restart Your Server
After updating `.env`, restart your backend server:

```bash
# Stop the server (Ctrl+C)
# Then restart:
npm run dev
# or
npm start
```

## Common Issues

### Issue 1: "EAUTH" Error
**Problem**: Authentication failed
**Solution**: 
- Make sure you're using an **App Password**, not your regular Gmail password
- Verify 2-Step Verification is enabled
- Regenerate the app password and update `.env`

### Issue 2: "ECONNECTION" Error
**Problem**: Cannot connect to Gmail
**Solution**:
- Check your internet connection
- Make sure port 465 is not blocked
- Try again in a few minutes

### Issue 3: App Password Not Working
**Solution**:
- Make sure there are **no spaces** in the password in `.env`
- Regenerate a new app password
- Restart your server after updating `.env`

## Development Mode (Temporary Workaround)

If you're in development and email isn't working, the OTP will be logged in your server console. You can:
1. Check your terminal/console where the server is running
2. Look for: `🔐 OTP for email@example.com: 123456`
3. Use that OTP to verify registration

**Note**: This only works in development mode. For production, you must fix the email configuration.

## Security Notes

- ⚠️ Never commit your `.env` file to Git
- ⚠️ App passwords are sensitive - keep them secure
- ⚠️ If you suspect your app password is compromised, revoke it and generate a new one

## Need Help?

If you're still having issues:
1. Run `node test-email.js` and check the error message
2. Verify your `.env` file has correct values
3. Make sure 2-Step Verification is enabled
4. Try generating a new app password
