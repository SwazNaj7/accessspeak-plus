# Quick Start Guide - AccessAll App 🚀

## First Time Setup (5 minutes)

### Step 1: Installation
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Using the App

### 1. Splash Screen
- You'll see the AccessAll logo with a beautiful gradient background
- Wait 3 seconds or it will automatically redirect to onboarding

### 2. Onboarding (First Time Users)

#### Page 1: Welcome
- Introduction to AccessAll features
- Click "Continue" to proceed

#### Page 2: Personal Information
- Enter your **Name** (required)
- Enter your **Email** (required)
- Click "Continue"

#### Page 3: Select Your Disabilities
You can select multiple options:
- 👁️ **Visual Impairment** - Screen reader, high contrast, TTS
- 👂 **Hearing Impairment** - Sign language, captions, visual alerts
- ♿ **Mobility Impairment** - Voice control, accessible routes
- 🧠 **Cognitive Impairment** - Simplified mode, task helpers
- 💬 **Speech Impairment** - Text-to-speech, saved phrases
- 🌟 **Multiple Disabilities** - All features combined

Click "Continue" after selecting

#### Page 4: Accessibility Preferences
- **Text Size**: Small, Medium, Large, Extra-Large
- **Contrast**: Normal, High, Low
- **Features**: Toggle Text-to-Speech, Speech-to-Text, Voice Nav, Haptic Feedback
- Click "Get Started" to complete setup

### 3. Dashboard (Your Home)

The dashboard shows:
- **Personalized greeting** with your name
- **Quick stats** about your tasks and activities
- **Personalized tools** based on your selected disabilities
- **Quick actions** for common tasks
- **Emergency SOS button** (top right, always visible)

### 4. Key Features

#### 📋 Create Your First Task
1. Click "New Task" button (top right or dashboard)
2. Enter task title (e.g., "Help with documentation pickup")
3. Add description (optional)
4. Select category: Documentation, Transportation, Medical, etc.
5. Set priority: Low, Medium, High, or Urgent
6. Add location and due date (optional)
7. Click "Create Task"

#### 💬 Try Communication Hub
1. Click "Communication Hub" from dashboard
2. **Text-to-Speech Tab**:
   - Type or paste text
   - Adjust reading speed (Slow/Medium/Fast)
   - Click "Speak Text" to hear it
3. **Speech-to-Text Tab**:
   - Click the microphone button
   - Start speaking
   - Your speech will be transcribed to text

#### 🗺️ Explore Accessibility Map
1. Click "Accessibility Map" from dashboard
2. Search for locations
3. Filter by features (ramps, elevators, braille, etc.)
4. View location details and reviews
5. Plan accessible routes

#### 🎓 Learning Center
1. Click "Learning Center"
2. Browse courses by category
3. Click "Start Course" or "Continue Learning"
4. Track your progress and earn certificates

#### 👥 Community
1. Click "Community"
2. Browse discussions, events, or resources
3. Click "New Post" to share
4. Like and reply to posts
5. Register for events

#### 🚨 Emergency Tools
1. Click "Emergency Tools" or the SOS button
2. Add emergency contacts with the "Add Contact" button
3. One-touch call to emergency services
4. Share your location with trusted contacts
5. View/edit your medical information card

#### ⚙️ Settings
1. Click "Settings" from dashboard
2. Update your profile information
3. Change your disability selections
4. Adjust appearance (text size, contrast, colors)
5. Toggle accessibility features on/off
6. Modify reading speed

## Tips for Best Experience

### For Visual Impairments
- Enable "Text-to-Speech" in Settings
- Set Text Size to "Large" or "Extra Large"
- Use "High Contrast" mode
- All interactive elements have ARIA labels for screen readers

### For Hearing Impairments
- Enable "Visual Notifications"
- Use the Sign Language translator in Communication Hub
- Enable "Speech-to-Text" for real-time captions

### For Mobility Impairments
- Enable "Voice Navigation"
- All buttons are large (44x44 pixels minimum)
- Full keyboard navigation support
- Use Tab key to navigate, Enter to select

### For Cognitive Impairments
- Enable "Simplified Mode" in Settings
- Use the Task Management system to organize activities
- Set text size to "Large" for easier reading
- Icons and emojis help with visual understanding

### For Speech Impairments
- Use "Text-to-Speech" to communicate
- Save frequently used phrases in Communication Hub
- Use the saved phrases library for quick access

## Keyboard Shortcuts

- **Tab**: Navigate forward through interactive elements
- **Shift + Tab**: Navigate backward
- **Enter/Space**: Activate buttons and links
- **Escape**: Close modals and dialogs
- **Arrow Keys**: Navigate within menus and lists

## Data Storage

All your data is stored locally in your browser:
- Profile information
- Disability preferences
- Tasks and activities
- Settings and customizations
- Emergency contacts

**Note**: If you clear browser data, you'll lose your information. Future versions will include cloud sync.

## Troubleshooting

### App won't load
- Clear browser cache
- Try a different browser (Chrome, Firefox, Safari recommended)
- Check console for errors (F12 in most browsers)

### Speech features not working
- Grant microphone permissions when prompted
- Check browser compatibility (works best in Chrome)
- Make sure you're on HTTPS (required for speech APIs)

### Tasks not saving
- Check if localStorage is enabled in your browser
- Try a different browser
- Don't use incognito/private mode

## Need Help?

- Check the full README.md for detailed documentation
- Open an issue on GitHub
- Contact support through the app

## What's Next?

After getting familiar with the app:
1. ✅ Customize your accessibility settings
2. ✅ Add emergency contacts
3. ✅ Create your first task
4. ✅ Join a community discussion
5. ✅ Start a learning course
6. ✅ Explore the accessibility map

---

**Enjoy using AccessAll! 🌟**

*Making the world more accessible, one feature at a time.*
