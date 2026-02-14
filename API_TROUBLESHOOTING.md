# Fix "Cannot GET /api" Error

## Problem
You're getting "Cannot GET /api" error when trying to access the API from your phone.

## ✅ What I Fixed

1. **Added root `/api` endpoint** - Now returns helpful message
2. **Server listens on `0.0.0.0`** - Accessible from network
3. **CORS enabled** - Allows requests from mobile app

## Quick Fix Steps:

### Step 1: Restart Backend Server

**Stop current server** (if running):
- Press `Ctrl + C` in terminal

**Start server again:**
```bash
cd backend
npm start
# OR
npm run dev
```

**You should see:**
```
✅ MongoDB Connected: ...
[Server] Registering routes...
[Server] Registered /api/auth
[Server] Registered /api/student
...
Server running on port 5000
Server accessible at http://10.10.201.60:5000
```

### Step 2: Test API Endpoints

**On your computer browser:**
- `http://localhost:5000/api` - Should show API info
- `http://localhost:5000/api/auth/login` - Should show route info or error (but connection works)

**On your phone browser (same Wi-Fi):**
- `http://10.10.201.60:5000/api` - Should show API info
- If this works, connection is good!

### Step 3: Check What Error You're Getting

**Common errors:**

1. **"Cannot GET /api"**
   - ✅ Fixed! Added root endpoint
   - Restart server to apply changes

2. **"Network request failed"**
   - Server not running
   - Wrong IP address
   - Firewall blocking
   - Different Wi-Fi networks

3. **"Connection refused"**
   - Server not listening on `0.0.0.0`
   - Wrong port
   - Server crashed

4. **CORS error**
   - Already fixed in server.js
   - Make sure `app.use(cors())` is present

### Step 4: Verify Server is Running Correctly

**Check server logs:**
When you start the server, you should see:
```
[Server] Registering routes...
[Server] Registered /api/auth
[Server] Registered /api/student
[Server] Registered /api/menu/public
...
Server running on port 5000
Server accessible at http://10.10.201.60:5000
```

**If routes aren't showing:**
- Check for errors in server.js
- Make sure all route files exist
- Check MongoDB connection

### Step 5: Test Login Endpoint

**Using curl (on computer):**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@nitj.ac.in\",\"password\":\"test123\"}"
```

**Using browser (on phone):**
- Can't test POST in browser, but GET endpoints should work
- Try: `http://10.10.201.60:5000/api`

## Common Issues & Solutions:

### Issue 1: Server Not Accessible from Phone

**Check:**
- ✅ Server running?
- ✅ Listening on `0.0.0.0`? (not just `localhost`)
- ✅ Firewall allows port 5000?
- ✅ Same Wi-Fi network?

**Fix:**
```bash
# Restart server
cd backend
npm start
```

### Issue 2: Routes Not Found

**Check server.js:**
- All route files exist?
- Routes registered correctly?
- No syntax errors?

**Fix:**
- Check console for errors
- Verify route files exist in `routes/` folder

### Issue 3: CORS Error

**Already fixed!** But verify:
```javascript
app.use(cors()); // Should be in server.js
```

### Issue 4: MongoDB Connection Error

**Server will still run**, but API endpoints may fail.

**Check:**
- MongoDB URI in `.env` is correct
- Internet connection (if using MongoDB Atlas)

## Testing Checklist:

- [ ] Backend server restarted
- [ ] Server shows "Server running on port 5000"
- [ ] Routes are registered (check console logs)
- [ ] `http://localhost:5000/api` works on computer
- [ ] `http://10.10.201.60:5000/api` works on phone browser
- [ ] Firewall allows port 5000
- [ ] Phone and computer on same Wi-Fi
- [ ] Frontend rebuilt: `npm run build` and `npx cap sync`

## Debug Steps:

1. **Check server is running:**
   ```bash
   # Should show node process
   tasklist | findstr node
   ```

2. **Check port is listening:**
   ```powershell
   netstat -an | findstr :5000
   # Should show: 0.0.0.0:5000 LISTENING
   ```

3. **Test from phone browser:**
   - Open Chrome/Safari on phone
   - Go to: `http://10.10.201.60:5000/api`
   - Should see JSON response

4. **Check server logs:**
   - When you access API, server should log: `[Request] GET /api`
   - If no logs, request isn't reaching server

## Still Not Working?

**Share these details:**
1. Exact error message from phone
2. Server console output
3. Result of `http://10.10.201.60:5000/api` in phone browser
4. Server logs when making request

The root `/api` endpoint is now added, so restart your server and test again! 🚀
