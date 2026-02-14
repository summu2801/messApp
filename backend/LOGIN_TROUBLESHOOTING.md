# Login Troubleshooting Guide

## Problem: "Invalid email or password" after registration

If you successfully registered but cannot login, follow these steps:

## Step 1: Check Your Email Format

**Common Mistake**: Make sure you're entering your **email address**, not a file path!

❌ **Wrong**: `OneDrive\Documents\Desktop\hello\mess-final-`  
✅ **Correct**: `yourname@nitj.ac.in`

The login form now prevents file paths from being entered, but make sure you:
- Clear the email field completely
- Type your email address manually
- Use the format: `yourname@nitj.ac.in`

## Step 2: Verify Student Exists in Database

Run this command to check if your student account was created:

```bash
cd backend
node check-student.js your-email@nitj.ac.in
```

This will show:
- ✅ If your account exists
- ❌ If your account doesn't exist
- Similar email addresses if found

**If student not found:**
- Registration might not have completed
- Check if OTP verification was successful
- Try registering again

## Step 3: Check Server Logs

When you try to login, check your backend server console. You should see:
```
Login attempt received
Email provided: your-email@nitj.ac.in
Password provided: ***
Normalized email: your-email@nitj.ac.in
Student found: YES/NO
Password valid: true/false
```

This will help identify the issue:
- **Student found: NO** → Account doesn't exist, registration failed
- **Password valid: false** → Wrong password or password hash issue

## Step 4: Verify Password

Make sure you're using the **exact same password** you used during registration:
- Check for typos
- Check for extra spaces
- Make sure Caps Lock is off
- Try typing password in a text editor first, then copy-paste

## Step 5: Check Registration Completion

Registration has two steps:
1. **Step 1**: Enter details → OTP sent to email
2. **Step 2**: Enter OTP → Account created

Make sure you completed **both steps**. If you only did Step 1, your account wasn't created.

## Step 6: Common Issues & Solutions

### Issue 1: Email Field Shows File Path
**Solution**: 
- Clear the browser cache
- Clear autofill data
- Manually type your email
- The form now prevents file paths

### Issue 2: "Student not found"
**Solution**:
- Registration didn't complete
- OTP verification failed
- Try registering again
- Check `check-student.js` output

### Issue 3: "Password mismatch"
**Solution**:
- Double-check your password
- Make sure you're using the password from registration
- Try resetting password using "Forgot Password"

### Issue 4: Account Inactive
**Solution**:
- Contact administrator
- Check database: `isActive` field should be `true`

## Step 7: Test Login with Debug Script

Create a test file `test-login.js`:

```javascript
require('dotenv').config();
const fetch = require('node-fetch');

const email = 'your-email@nitj.ac.in';
const password = 'your-password';

fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
})
.then(res => res.json())
.then(data => {
  console.log('Response:', JSON.stringify(data, null, 2));
})
.catch(err => console.error('Error:', err));
```

## Step 8: Check Database Directly

If you have MongoDB access, check:
```javascript
db.students.findOne({ email: "your-email@nitj.ac.in" })
```

This will show:
- If student exists
- Email format
- Password hash (should exist)
- isActive status

## Still Having Issues?

1. **Check backend server is running**: `npm run dev` in backend folder
2. **Check frontend is running**: Should be on `http://localhost:5173`
3. **Check API URL**: Should be `http://localhost:5000/api`
4. **Check browser console**: Look for JavaScript errors
5. **Check network tab**: See actual API request/response

## Quick Fix: Re-register

If nothing works:
1. Make sure you use a **different email** or delete the old account
2. Complete full registration (both steps)
3. Try login immediately after registration
4. Check server logs for any errors
