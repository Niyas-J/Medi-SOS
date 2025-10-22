# 🚀 Quick Setup Guide - MediSOS

## 📱 Get Started in 5 Minutes!

### Step 1: Get Telegram Bot Token (2 minutes)

1. Open **Telegram** app
2. Search for: **@BotFather**
3. Send command: `/newbot`
4. Follow prompts:
   - Bot name: `MediSOS Alert`
   - Bot username: `YourName_MediSOS_Bot`
5. **Copy the token** (looks like: `123456:ABC-DEF1234...`)

### Step 2: Get Your Chat ID (1 minute)

1. Search for: **@userinfobot**
2. Start the bot
3. **Copy your ID** (looks like: `123456789`)

### Step 3: Configure MediSOS (1 minute)

Open `script.js` and update lines 5-6:

```javascript
const TELEGRAM_BOT_TOKEN = '123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11';  // Paste here
const TELEGRAM_CHAT_ID = '123456789';  // Paste here
```

### Step 4: Start Your Bot (30 seconds)

1. Search for your bot username in Telegram
2. Click **"Start"** button
3. Done!

### Step 5: Test It! (30 seconds)

1. Open `index.html` in your browser
2. Enter your name
3. Click the big **SOS** button
4. Allow location access
5. **Check Telegram** - you should get a message with your location!

---

## ✅ That's It!

You now have a working emergency alert system!

---

## 🔥 Optional: Add Firebase (5 more minutes)

### Why?
- Save alert history
- View past emergencies
- Sync across devices

### How?

1. **Create Firebase Project:**
   - Go to: https://console.firebase.google.com/
   - Click "Add project"
   - Name: `MediSOS`
   - Create

2. **Enable Realtime Database:**
   - Click "Realtime Database" in sidebar
   - Click "Create Database"
   - Choose location
   - Start in **test mode**

3. **Get Config:**
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps"
   - Click web icon `</>`
   - Register app
   - **Copy the config**

4. **Update `index.html`** (lines 233-240):
```javascript
const firebaseConfig = {
    apiKey: "YOUR_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT.firebaseio.com",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_ID",
    appId: "YOUR_APP_ID"
};
```

---

## 🎯 Quick Reference

| What | Where | Example |
|------|-------|---------|
| Bot Token | `script.js` line 5 | `123456:ABC-DEF...` |
| Chat ID | `script.js` line 6 | `123456789` |
| Firebase Config | `index.html` lines 233-240 | Object with keys |

---

## 🆘 Quick Troubleshooting

**No Telegram message?**
- Check bot token and chat ID
- Make sure you clicked "Start" on your bot
- Look for errors in browser console (F12)

**Location not working?**
- Allow location permission in browser
- Try HTTPS (or localhost)
- Check browser supports geolocation

**Map not showing?**
- Refresh page
- Check ad blocker
- Click "Open in Google Maps" instead

---

## 📞 Need Help?

1. Check `README.md` for full documentation
2. Review browser console for errors
3. Test Telegram bot: send it a message directly
4. Make sure location permission is granted

---

**You're all set! Stay safe!** 🚑✨

