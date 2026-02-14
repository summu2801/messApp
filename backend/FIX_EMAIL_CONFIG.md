# Fix Email Configuration - Students Not Receiving OTP

## Problem
Students are not receiving OTP emails. OTP only shows in console.

## Root Cause
Your `.env` file has invalid email configuration:
```
EMAIL_USER=harshit          ❌ WRONG - Not a valid email
EMAIL_PASSWORD=tafibczcrhqqqxxd
```

## Solution: Fix Email Configuration

### Step 1: Use a Valid Gmail Address

Your `EMAIL_USER` must be a **full Gmail email address**, not just a username.

**Current (Wrong):**
```
EMAIL_USER=harshit
```

**Should be (Correct):**
```
EMAIL_USER=harshit@gmail.com
```

Or use any Gmail address you have access to:
```
EMAIL_USER=yourname@gmail.com
EMAIL_USER=mess.nitj@gmail.com
```

### Step 2: Generate Gmail App Password

You **CANNOT** use your regular Gmail password. You need a **Gmail App Password**.

#### How to Get Gmail App Password:

1. **Enable 2-Step Verification:**
   - Go to: https://myaccount.google.com/security
   - Under "Signing in to Google", click **"2-Step Verification"**
   - Follow prompts to enable it (verify phone number)

2. **Generate App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Sign in if needed
   - Under "Select app", choose **"Mail"**
   - Under "Select device", choose **"Other (Custom name)"**
   - Type: **"NITJ Mess Portal"** (or any name)
   - Click **"Generate"**
   - **Copy the 16-character password** (looks like: `abcd efgh ijkl mnop`)
   - ⚠️ **Important:** Copy it immediately - you won't see it again!

3. **Update .env File:**
   ```
   EMAIL_USER=yourname@gmail.com
   EMAIL_PASSWORD=abcdefghijklmnop
   ```
   - Remove spaces from the app password
   - Use the full email address

### Step 3: Update Your .env File

Open `backend/.env` and update:

```env
MONGODB_URI=mongodb+srv://bk081488_db_user:lulumba2801@cluster0.wu1dyog.mongodb.net/?appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
PORT=5000

EMAIL_USER=yourname@gmail.com          # ✅ Full Gmail address
EMAIL_PASSWORD=your_16_char_app_password  # ✅ Gmail App Password (no spaces)
```

### Step 4: Test Email Configuration

Run the test script:

```bash
cd backend
node test-email.js
```

**Expected Output (Success):**
```
✅ Transporter verified successfully!
✅ Test email sent successfully!
📧 Check your inbox at: yourname@gmail.com
```

**If it fails**, check the error message and follow the solutions provided.

### Step 5: Restart Your Server

After updating `.env`:
1. Stop your backend server (Ctrl+C)
2. Restart it:
   ```bash
   npm run dev
   # or
   npm start
   ```

### Step 6: Test Registration

1. Try registering a new student
2. Check if email is sent (check inbox)
3. Check server console - should show: `✅ OTP email sent successfully`

## Common Issues

### Issue 1: "Invalid EMAIL_USER format"
**Error:** `Invalid EMAIL_USER format: "harshit"`
**Solution:** Use full email: `harshit@gmail.com`

### Issue 2: "EAUTH" Error
**Error:** Authentication failed
**Solution:**
- Make sure you're using **App Password**, not regular password
- Verify 2-Step Verification is enabled
- Regenerate app password

### Issue 3: "Email not sending"
**Solution:**
- Check spam folder
- Verify email address is correct
- Check server console for errors
- Run `node test-email.js` to debug

## Quick Checklist

- [ ] EMAIL_USER is full email address (e.g., `name@gmail.com`)
- [ ] EMAIL_PASSWORD is Gmail App Password (16 characters, no spaces)
- [ ] 2-Step Verification is enabled on Gmail
- [ ] Test email works: `node test-email.js`
- [ ] Server restarted after updating .env
- [ ] Registration sends email successfully

## Example .env Configuration

```env
# MongoDB
MONGODB_URI=mongodb+srv://bk081488_db_user:lulumba2801@cluster0.wu1dyog.mongodb.net/?appName=Cluster0

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345

# Server
PORT=5000

# Email (Gmail)
EMAIL_USER=mess.nitj@gmail.com
EMAIL_PASSWORD=abcdefghijklmnop
```

## Need Help?

1. Run `node test-email.js` to see exact error
2. Check server console when registration happens
3. Verify Gmail account settings
4. Check spam folder
