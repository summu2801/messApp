# Fix Server Connection Error on Phone

## Problem
After login, you're getting a server error on your phone. This is because the backend server needs to be accessible from your phone's network.

## ✅ Solution Applied

I've updated your `server.js` to listen on all network interfaces (`0.0.0.0`) instead of just localhost.

## Steps to Fix:

### Step 1: Restart Your Backend Server

**Stop the current server** (if running):
- Press `Ctrl + C` in the terminal where backend is running

**Start the server again:**
```bash
cd backend
npm start
# OR if using nodemon:
npm run dev
```

You should see:
```
Server running on port 5000
Server accessible at http://10.10.201.60:5000
Local access: http://localhost:5000
```

### Step 2: Check Windows Firewall

Your Windows Firewall might be blocking port 5000. Allow it:

**Option A: Windows Defender Firewall**
1. Search "Windows Defender Firewall" in Start menu
2. Click "Advanced settings"
3. Click "Inbound Rules" → "New Rule"
4. Select "Port" → Next
5. Select "TCP" and enter port `5000` → Next
6. Select "Allow the connection" → Next
7. Check all profiles (Domain, Private, Public) → Next
8. Name it "Node.js Server Port 5000" → Finish

**Option B: Quick PowerShell Command (Run as Administrator)**
```powershell
New-NetFirewallRule -DisplayName "Node.js Server" -Direction Inbound -LocalPort 5000 -Protocol TCP -Action Allow
```

### Step 3: Verify Server is Running

**On your computer**, open a browser and test:
- `http://localhost:5000/api` (should work)
- `http://10.10.201.60:5000/api` (should also work)

**On your phone** (connected to same Wi-Fi):
- Open browser and go to: `http://10.10.201.60:5000/api`
- You should see a response (or an error page, but connection should work)

### Step 4: Check Network Connection

**Make sure:**
- ✅ Your phone and computer are on the **same Wi-Fi network**
- ✅ Backend server is running
- ✅ Firewall allows port 5000
- ✅ Your IP address is still `10.10.201.60` (check with `ipconfig`)

### Step 5: Test the App Again

1. **Rebuild your frontend** (if you made changes):
   ```bash
   cd frontend
   npm run build
   npx cap sync
   ```

2. **Run the app** on your phone from Android Studio

3. **Try logging in** - it should work now!

## Troubleshooting

### Still Getting Connection Error?

**Check if server is accessible:**
```bash
# On your computer, test:
curl http://10.10.201.60:5000/api

# Or open browser:
http://10.10.201.60:5000/api
```

**Check your IP address:**
```bash
ipconfig
```
Look for "IPv4 Address" under "Wireless LAN adapter Wi-Fi"
- If it changed, update all API URLs in frontend code

**Check if port is listening:**
```powershell
netstat -an | findstr :5000
```
Should show `LISTENING` on `0.0.0.0:5000`

### Common Issues:

1. **"Network request failed"**
   - Server not running
   - Wrong IP address
   - Firewall blocking

2. **"Connection refused"**
   - Server not listening on 0.0.0.0
   - Wrong port number

3. **"Timeout"**
   - Different Wi-Fi networks
   - Firewall blocking
   - Server crashed

## Quick Checklist:

- [ ] Backend server restarted with new configuration
- [ ] Firewall allows port 5000
- [ ] Phone and computer on same Wi-Fi
- [ ] IP address is correct (10.10.201.60)
- [ ] Server accessible from phone's browser
- [ ] Frontend rebuilt and synced
- [ ] App tested on phone

## Test Connection from Phone:

1. **Open browser on your phone**
2. **Go to:** `http://10.10.201.60:5000/api`
3. **If you see a response** (even an error page), connection works!
4. **If "can't connect"**, check firewall and network

Once connection works, your app login should work too! 🚀
