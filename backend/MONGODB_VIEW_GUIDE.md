# How to View Your Data in MongoDB

## Option 1: MongoDB Atlas Web Interface (Easiest - No Installation)

### Step 1: Go to MongoDB Atlas
1. Open your browser
2. Go to: **https://cloud.mongodb.com/**
3. Sign in with your MongoDB Atlas account

### Step 2: Access Your Cluster
1. Click on your cluster: **Cluster0**
2. Click **"Browse Collections"** button (or "Collections" tab)

### Step 3: View Your Database
1. Select your database (usually `mess_project` or check your connection string)
2. You'll see collections:
   - **`students`** - All student accounts
   - **`tempregistrations`** - Pending registrations (OTP not verified)
   - **`munshis`** - Mess staff accounts
   - Other collections if you have them

### Step 4: Browse Data
1. Click on any collection (e.g., `students`)
2. See all documents (records) in that collection
3. Click on any document to see full details
4. Use filters/search to find specific records

## Option 2: MongoDB Compass (Desktop App - Better UI)

### Step 1: Download MongoDB Compass
1. Go to: **https://www.mongodb.com/try/download/compass**
2. Download **MongoDB Compass** (free)
3. Install it on your computer

### Step 2: Get Your Connection String
Your connection string from `.env`:
```
mongodb+srv://bk081488_db_user:lulumba2801@cluster0.wu1dyog.mongodb.net/?appName=Cluster0
```

**Note:** You might need to add the database name:
```
mongodb+srv://bk081488_db_user:lulumba2801@cluster0.wu1dyog.mongodb.net/mess_project?appName=Cluster0
```

### Step 3: Connect in MongoDB Compass
1. Open MongoDB Compass
2. Paste your connection string in the connection field
3. Click **"Connect"**
4. If it asks for password, use: `lulumba2801`

### Step 4: Browse Your Collections
1. You'll see your database on the left sidebar
2. Click on your database name
3. See all collections:
   - `students`
   - `tempregistrations`
   - `munshis`
   - etc.

### Step 5: View Documents
1. Click on `students` collection
2. See all student records in a table view
3. Click on any document to see full JSON
4. Use filters/search at the top

## Option 3: Find Your Database Name

If you're not sure which database name to use, check your connection string or run:

```bash
cd backend
node view-database.js
```

This will show you what's in your database and help identify the database name.

## Quick Connection String

Based on your `.env` file, here's your connection info:

**Connection String:**
```
mongodb+srv://bk081488_db_user:lulumba2801@cluster0.wu1dyog.mongodb.net/mess_project?appName=Cluster0
```

**Or try without database name first:**
```
mongodb+srv://bk081488_db_user:lulumba2801@cluster0.wu1dyog.mongodb.net/?appName=Cluster0
```

**Credentials:**
- Username: `bk081488_db_user`
- Password: `lulumba2801`
- Cluster: `cluster0.wu1dyog.mongodb.net`

## What You'll See

### Students Collection
Each document looks like:
```json
{
  "_id": "...",
  "name": "Student Name",
  "email": "student@nitj.ac.in",
  "rollNo": "2023CS001",
  "password": "$2a$12$...", // Hashed password
  "hostelNo": "BH-1",
  "roomNo": "101",
  "phoneNo": "9876543210",
  "isActive": true,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### TempRegistrations Collection
Pending registrations (OTP not verified):
```json
{
  "_id": "...",
  "name": "Student Name",
  "email": "student@nitj.ac.in",
  "password": "plaintext", // Temporary
  "rollNo": "2023CS001",
  "otp": "123456",
  "otpExpires": "2024-01-15T10:40:00.000Z",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

## Troubleshooting

### "Cannot connect"
- Check your internet connection
- Verify IP is whitelisted in MongoDB Atlas
- Check username/password are correct

### "Database not found"
- Try connecting without database name first
- Check what databases exist
- Database might be created automatically when first document is saved

### "Collection is empty"
- No data has been saved yet
- Check if registration completed successfully
- Run `node view-database.js` to verify

### "Authentication failed"
- Double-check username and password
- Make sure special characters in password are correct
- Try regenerating connection string from MongoDB Atlas

## Recommended: MongoDB Atlas Web Interface

**Easiest way - No installation needed:**

1. Go to: **https://cloud.mongodb.com/**
2. Sign in
3. Click **"Browse Collections"**
4. Select your database
5. View your data!

This is the quickest way to see your data without installing anything.
