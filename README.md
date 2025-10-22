# 🚨 MediSOS - Smart Emergency Alert System

A futuristic, responsive emergency alert web application that sends instant notifications via Telegram with live location tracking.

---

## ✨ Features

- 🆘 **One-Click Emergency Alert** - Large, glowing SOS button
- 📍 **Live Location Tracking** - Automatic GPS coordinates via HTML5 Geolocation API
- 📱 **Telegram Integration** - Instant alerts sent to your Telegram bot
- 🗺️ **Google Maps Preview** - Visual map display with clickable link
- 🎵 **Audio & Visual Feedback** - Siren sound + red flashing background
- 🔥 **Firebase Integration** - Optional real-time database logging
- 📱 **Fully Responsive** - Works on mobile and desktop
- 🎨 **Modern UI** - Sleek, futuristic design with Tailwind CSS

---

## 🚀 Quick Start

### 1. Get Your Telegram Bot Credentials

#### Create a Telegram Bot:
1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Follow instructions to create your bot
4. Copy the **Bot Token** (looks like: `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`)

#### Get Your Chat ID:
1. Search for `@userinfobot` on Telegram
2. Start a chat with it
3. It will show your **Chat ID** (looks like: `123456789`)

### 2. Configure the Application

#### Update `script.js` (Lines 5-6):
```javascript
const TELEGRAM_BOT_TOKEN = '123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11';
const TELEGRAM_CHAT_ID = '123456789';
```

### 3. Optional: Configure Firebase

#### Update `index.html` (Lines 233-240):
```javascript
const firebaseConfig = {
    apiKey: "AIza...",
    authDomain: "your-project.firebaseapp.com",
    databaseURL: "https://your-project-default-rtdb.firebaseio.com",
    projectId: "your-project",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123..."
};
```

**Get Firebase credentials:**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Add a web app
4. Copy the configuration object

### 4. Run the Application

Simply open `index.html` in your browser!

For local development:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Or just open index.html directly
```

Then visit: `http://localhost:8000`

---

## 📋 How to Use

1. **Enter your name** in the form field
2. **(Optional)** Add health information (allergies, medications, etc.)
3. **Click the large SOS button**
4. **Allow location access** when prompted by your browser
5. **Wait for confirmation** - you'll see:
   - Red flashing background
   - Success message
   - Your location on map
   - Siren sound plays

You'll receive a Telegram message with:
- Your name and health info
- GPS coordinates
- Clickable Google Maps link
- Timestamp

---

## 🛠️ Configuration Guide

### Telegram Bot Setup (Detailed)

**Step 1: Create Bot**
```
1. Open Telegram
2. Search: @BotFather
3. Send: /newbot
4. Name your bot: "MediSOS Alert Bot"
5. Username: MediSOSBot (or any available name)
6. Copy the token you receive
```

**Step 2: Get Your Chat ID**
```
Option A: Using @userinfobot
1. Search: @userinfobot
2. Start chat
3. Copy your ID

Option B: Using @RawDataBot
1. Search: @RawDataBot  
2. Send any message
3. Look for "from": {"id": 123456789}
4. Copy that ID
```

**Step 3: Start Your Bot**
```
1. Search for your bot username
2. Click "Start" button
3. This allows the bot to send you messages
```

### Firebase Setup (Optional)

**Step 1: Create Project**
```
1. Go to: https://console.firebase.google.com/
2. Click "Add project"
3. Name: MediSOS
4. Disable Google Analytics (optional)
5. Click "Create project"
```

**Step 2: Create Realtime Database**
```
1. In Firebase Console, go to "Realtime Database"
2. Click "Create Database"
3. Choose location (closest to you)
4. Start in "Test mode" (for development)
5. Click "Enable"
```

**Step 3: Get Configuration**
```
1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click web icon (</>)
4. Register app: "MediSOS Web"
5. Copy the firebaseConfig object
6. Paste into index.html (line 233)
```

### Google Maps API (Optional)

For better map embedding:
```
1. Go to: https://console.cloud.google.com/
2. Create a new project
3. Enable "Maps Embed API"
4. Create credentials (API key)
5. Update script.js line 325 with your API key
```

**Note:** The app works without Maps API key using the embed fallback!

---

## 📱 Telegram Message Format

When SOS is pressed, you receive:
```
🚨 EMERGENCY ALERT!
🆘 Need Immediate Help!

👤 Name: John Doe
💊 Health Info: Diabetic, Blood Type O+

📍 Location:
Latitude: 28.6139
Longitude: 77.2090

🗺️ Maps Link:
https://www.google.com/maps?q=28.6139,77.2090

⏰ Time: 10/21/2025, 6:30:45 PM

This is an automated emergency alert from MediSOS.
```

---

## 🎨 Customization

### Change Colors:
Edit Tailwind config in `index.html` (lines 12-18):
```javascript
colors: {
    'emergency': '#your-color',
    'emergency-dark': '#your-dark-color',
}
```

### Change Button Size:
Edit `index.html` line 134:
```html
<button class="... w-64 h-64 ...">  <!-- Change w-64 h-64 -->
```

### Add More Fields:
Add inputs before line 130 in `index.html`:
```html
<div>
    <label>Phone Number</label>
    <input type="tel" id="phoneNumber" ...>
</div>
```

Update `script.js` to include in alert (line 50):
```javascript
phoneNumber: document.getElementById('phoneNumber').value
```

---

## 🔒 Security & Privacy

- ✅ Location is **only shared when SOS is pressed**
- ✅ No tracking or background location access
- ✅ All data stays in your Firebase (if configured)
- ✅ Telegram messages are end-to-end encrypted
- ✅ No third-party analytics or tracking

### Production Security Tips:

1. **Protect API Keys:**
   - Move credentials to environment variables
   - Use a backend proxy for Telegram API calls
   - Enable Firebase security rules

2. **Firebase Rules (for production):**
```json
{
  "rules": {
    "emergencyAlerts": {
      ".write": true,
      ".read": "auth != null"
    }
  }
}
```

---

## 🌐 Deployment

### Deploy to Netlify:
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --dir=MediSOS --prod
```

### Deploy to Vercel:
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd MediSOS
vercel
```

### Deploy to GitHub Pages:
```bash
1. Create a new repository
2. Upload files to main branch
3. Go to Settings → Pages
4. Select main branch
5. Save
```

---

## 🐛 Troubleshooting

### "Location permission denied"
- **Fix:** Enable location in browser settings
- Chrome: Settings → Privacy → Location
- Firefox: about:permissions

### "Telegram message not received"
- **Check:** Bot token and chat ID are correct
- **Check:** You've started the bot (click "Start")
- **Check:** No typos in credentials
- **Test:** Try sending a message to your bot first

### "Firebase error"
- **Check:** Configuration object is complete
- **Check:** Database rules allow writes
- **Note:** App works without Firebase!

### "Map not loading"
- **Try:** Refresh the page
- **Note:** Maps may be blocked by ad blockers
- **Alternative:** Click "Open in Google Maps" link

### "Sound not playing"
- **Reason:** Browsers block autoplay
- **Fix:** Click anywhere on page first, then SOS
- **Note:** Sound is optional, alert still works!

---

## 📊 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome 90+ | ✅ Full | Recommended |
| Firefox 88+ | ✅ Full | Works great |
| Safari 14+ | ✅ Full | iOS supported |
| Edge 90+ | ✅ Full | Chromium-based |
| Opera 76+ | ✅ Full | Works well |

**Mobile:**
- ✅ iOS Safari 14+
- ✅ Android Chrome 90+
- ✅ Samsung Internet 14+

---

## 🎯 Use Cases

- 🏥 **Medical Emergencies** - Quick access to help
- 👴 **Elderly Care** - Simple one-button solution
- 🏃 **Personal Safety** - For joggers, travelers
- 🏫 **School/Campus Safety** - Emergency notifications
- 🏢 **Workplace Safety** - Quick incident reporting

---

## 📝 To-Do / Future Enhancements

- [ ] Add multiple emergency contact support
- [ ] Voice call integration
- [ ] Photo capture and send
- [ ] Offline mode with queue
- [ ] SMS fallback option
- [ ] WhatsApp integration
- [ ] Apple Watch support
- [ ] Multi-language support

---

## 🤝 Contributing

Feel free to fork, modify, and improve! Some ideas:
- Add more notification channels (WhatsApp, SMS)
- Improve UI/UX
- Add dark/light mode toggle
- Create mobile app version
- Add user authentication

---

## ⚠️ Disclaimer

This is a **demo/prototype** emergency alert system. For production use:
- Implement proper authentication
- Add rate limiting
- Use secure backend for API calls
- Comply with local emergency services regulations
- Test thoroughly before deploying
- **Always call official emergency services (911, 112, etc.) for real emergencies**

---

## 📄 License

MIT License - Free to use and modify!

---

## 📞 Support

- Check the troubleshooting section above
- Review Telegram Bot API docs: https://core.telegram.org/bots/api
- Firebase docs: https://firebase.google.com/docs
- Open an issue on GitHub

---

## 🎉 Credits

Built with:
- **Tailwind CSS** - Styling
- **Font Awesome** - Icons
- **Telegram Bot API** - Notifications
- **Firebase** - Database (optional)
- **HTML5 Geolocation API** - Location tracking

---

**Your safety is our priority!** 🚑💙

---

Made with ❤️ for emergency preparedness

