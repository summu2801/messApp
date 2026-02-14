# How to View Your Database Data

## Quick Commands

### 1. View All Database Contents
Shows all students, pending registrations, and munshis:

```bash
cd backend
node view-database.js
```

**Output includes:**
- All students with their details
- Pending registrations (OTP not verified)
- Munshis (mess staff)
- Summary statistics

### 2. View Specific Student Details
View detailed information about a specific student:

```bash
cd backend
node view-student-details.js student@nitj.ac.in
```

**Shows:**
- All student information
- Account status
- Timestamps
- Raw database data

### 3. Check if Student Exists
Quick check if a student exists:

```bash
cd backend
node check-student.js student@nitj.ac.in
```

### 4. Check Pending Registrations
View pending registrations (OTP not verified):

```bash
cd backend
node check-pending-registrations.js student@nitj.ac.in
```

## Examples

### View All Data
```bash
cd backend
node view-database.js
```

**Sample Output:**
```
👥 STUDENTS TABLE
Total Students: 5

1. John Doe
   📧 Email: john.doe@nitj.ac.in
   🆔 Roll No: 2023CS001
   🏠 Hostel: BH-1
   🚪 Room: 101
   📱 Phone: 9876543210
   ✅ Active: Yes
   📅 Created: 2024-01-15T10:30:00.000Z
```

### View Specific Student
```bash
node view-student-details.js pramody.cs.23@nitj.ac.in
```

### List All Students
```bash
node check-student.js
```
(Without email argument, lists all students)

## Using MongoDB Compass (GUI Tool)

If you prefer a visual interface:

1. **Download MongoDB Compass:**
   - Go to: https://www.mongodb.com/try/download/compass
   - Download and install

2. **Connect to Your Database:**
   - Open MongoDB Compass
   - Paste your connection string from `.env`:
     ```
     mongodb+srv://bk081488_db_user:lulumba2801@cluster0.wu1dyog.mongodb.net/?appName=Cluster0
     ```
   - Click "Connect"

3. **Browse Collections:**
   - Find your database (usually `mess_project` or similar)
   - Click on collections:
     - `students` - All student accounts
     - `tempregistrations` - Pending registrations
     - `munshis` - Mess staff accounts

4. **View Documents:**
   - Click on any collection
   - See all documents (records)
   - Click on a document to see full details
   - Use filters to search

## Using MongoDB Shell (mongosh)

If you have MongoDB shell installed:

```bash
mongosh "your-connection-string"
```

Then run queries:
```javascript
// Show all databases
show dbs

// Use your database
use mess_project

// Show all collections
show collections

// Find all students
db.students.find().pretty()

// Find specific student
db.students.findOne({ email: "student@nitj.ac.in" })

// Count students
db.students.countDocuments()

// Find active students
db.students.find({ isActive: true }).pretty()
```

## Common Queries

### Find Student by Email
```bash
node view-student-details.js student@nitj.ac.in
```

### Find Student by Roll Number
You can modify the script or use MongoDB directly:
```javascript
db.students.findOne({ rollNo: "2023CS001" })
```

### List All Students
```bash
node view-database.js
```

### Check Registration Status
```bash
node check-pending-registrations.js student@nitj.ac.in
```

## Troubleshooting

### "Cannot connect to MongoDB"
- Check your `.env` file has correct `MONGODB_URI`
- Verify MongoDB Atlas IP whitelist includes your IP
- Check internet connection

### "Collection not found"
- Database might be empty
- Collection name might be different
- Check MongoDB Compass to see actual collection names

### "Module not found"
- Make sure you're in the `backend` directory
- Run `npm install` if needed

## Security Note

⚠️ **Important:** The scripts hide password hashes for security. Never expose passwords or connection strings publicly.

## Quick Reference

| Command | Purpose |
|---------|---------|
| `node view-database.js` | View all data |
| `node view-student-details.js <email>` | View specific student |
| `node check-student.js <email>` | Quick check if student exists |
| `node check-pending-registrations.js <email>` | Check pending registrations |
