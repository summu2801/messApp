# Complete Registration Guide

## Problem: Student Not Found in Database

You ran `check-student.js` and got **"Student not found!"** - this means your registration was **not completed**.

## Why This Happens

Registration has **TWO STEPS**:
1. ✅ **Step 1**: Enter details → OTP sent (This you completed)
2. ❌ **Step 2**: Enter OTP → Account created (This step was missed!)

If you only completed Step 1, your account was **never created**.

## Solution: Complete Registration

### Option 1: Check for Pending Registration

Run this command to see if you have a pending registration with an OTP:

```bash
cd backend
node check-pending-registrations.js pramody.cs.23@nitj.ac.in
```

**If pending registration found:**
- You'll see the OTP code
- Check if it's expired (10 minutes)
- If valid, use that OTP to complete registration
- If expired, register again

**If no pending registration:**
- Registration expired (cleaned up after 10 minutes)
- You need to register again from scratch

### Option 2: Register Again

Since your account doesn't exist, you need to complete the full registration:

#### Step 1: Go to Registration Page
- Navigate to: `http://localhost:5173/login`
- Click "Create Account" or registration link

#### Step 2: Fill Registration Form
Enter all details:
- Name
- Email: `pramody.cs.23@nitj.ac.in`
- Password
- Roll Number
- Hostel
- Room Number
- Phone Number

#### Step 3: Submit Registration
- Click "Create Account"
- **Check your backend server console** for the OTP
- Look for: `🔐 OTP for pramody.cs.23@nitj.ac.in: 123456`

#### Step 4: Enter OTP
- The form should show an OTP input field
- Enter the 6-digit OTP from server console (or email if email is working)
- Click "Verify" or "Complete Registration"

#### Step 5: Verify Account Created
After OTP verification, run:
```bash
node check-student.js pramody.cs.23@nitj.ac.in
```

You should see: **✅ Student found!**

## Important Notes

### Email Not Working?
If email sending fails (which is likely based on earlier errors):
- **Check your backend server console** - the OTP is logged there
- Look for: `🔐 OTP for email@nitj.ac.in: 123456`
- Use that OTP to complete registration

### OTP Expired?
- OTPs expire after 10 minutes
- If expired, you need to register again
- A new OTP will be generated

### Registration Flow

```
Registration Form
    ↓
Submit Details
    ↓
OTP Generated & Saved
    ↓
OTP Sent (Email or Console)
    ↓
[YOU ARE HERE IF YOU DIDN'T VERIFY OTP]
    ↓
Enter OTP
    ↓
Verify OTP
    ↓
Student Account Created ✅
    ↓
Login Possible!
```

## Troubleshooting

### Issue: "OTP expired"
**Solution**: Register again - OTPs expire after 10 minutes

### Issue: "Invalid OTP"
**Solution**: 
- Make sure you're using the OTP from server console
- Check for typos
- Make sure you're using the correct email

### Issue: "Student already exists"
**Solution**: 
- Check if account was created: `node check-student.js your-email@nitj.ac.in`
- If exists, try logging in
- If not, there might be a duplicate email/rollNo issue

### Issue: Email field shows file path
**Solution**: 
- Clear the field completely
- Type email manually: `pramody.cs.23@nitj.ac.in`
- Don't paste file paths

## Quick Checklist

- [ ] Registration form submitted
- [ ] OTP received (check server console)
- [ ] OTP entered in verification form
- [ ] OTP verified successfully
- [ ] Account verified: `node check-student.js your-email@nitj.ac.in`
- [ ] Login attempted with correct email and password

## Next Steps

1. **Check for pending registration:**
   ```bash
   node check-pending-registrations.js pramody.cs.23@nitj.ac.in
   ```

2. **If found, use the OTP to complete registration**

3. **If not found, register again:**
   - Fill registration form
   - Get OTP from server console
   - Enter OTP to verify
   - Verify account created

4. **Then try logging in**

## Still Having Issues?

Check these:
1. Backend server is running (`npm run dev` in backend folder)
2. Frontend is running (should be on port 5173)
3. Check server console for errors
4. Check browser console for errors
5. Verify MongoDB connection is working
