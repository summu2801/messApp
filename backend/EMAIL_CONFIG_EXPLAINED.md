# Email Configuration Explained

## Understanding Gmail App Password vs Email Address

### What You Named Your App Password
When you created the Gmail App Password, you named it **"harshit"** - this is just a **label** for your reference. It doesn't affect anything.

### What Goes in .env File

**EMAIL_USER** = Your **actual Gmail email address** (must be full email)
**EMAIL_PASSWORD** = The **16-character app password** you generated

## Example

If your Gmail account is `harshit@gmail.com`:

```env
EMAIL_USER=harshit@gmail.com          # ✅ Your actual Gmail address
EMAIL_PASSWORD=tafibczcrhqqqxxd       # ✅ The 16-character app password
```

**NOT:**
```env
EMAIL_USER=harshit                    # ❌ Wrong - just a name/label
EMAIL_PASSWORD=tafibczcrhqqqxxd
```

## How to Find Your Gmail Address

1. Check what Gmail account you used when creating the App Password
2. It's usually: `yourname@gmail.com`
3. If you're not sure, check:
   - Your Gmail inbox
   - Your Google Account settings
   - The email address you use to sign in to Gmail

## Step-by-Step Fix

### Step 1: Identify Your Gmail Address
- What email address do you use to sign in to Gmail?
- Example: `harshit@gmail.com`, `harshit123@gmail.com`, etc.

### Step 2: Update .env File

Open `backend/.env` and update:

```env
EMAIL_USER=your-actual-gmail@gmail.com    # Replace with YOUR actual Gmail
EMAIL_PASSWORD=tafibczcrhqqqxxd           # Your app password (keep as is)
```

### Step 3: Test

Run:
```bash
cd backend
node test-email.js
```

This will tell you if the email address is correct.

## Common Gmail Address Formats

Your EMAIL_USER should look like one of these:
- `harshit@gmail.com`
- `harshit123@gmail.com`
- `harshit.kumar@gmail.com`
- `yourname@gmail.com`

**NOT:**
- `harshit` (just the name)
- `harshit@` (incomplete)
- `@gmail.com` (missing username)

## Quick Check

Run this to see what email is configured:
```bash
cd backend
node -e "require('dotenv').config(); console.log('EMAIL_USER:', process.env.EMAIL_USER);"
```

If it doesn't show a full email address with `@gmail.com`, you need to fix it!
