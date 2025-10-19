# AccessAll - Inclusive Accessibility App 🌟

A comprehensive, inclusive mobile and web application that empowers individuals with diverse disabilities through integrated tools for communication, accessibility mapping, assistive technology, and community support.

## ✨ Features

### 🎯 Personalized Dashboard
- **Dynamic customization** based on user's disability profile
- Quick-access tiles for primary features tailored to your needs
- Real-time task management and status tracking
- Emergency assistance button (always visible)
- Personalized feature recommendations based on selected disabilities
- Visual statistics for tasks and activities

### 🚀 Onboarding Experience
- Beautiful splash screen with smooth animations
- Interactive disability type selection with detailed descriptions
- Multiple authentication options support
- Comprehensive accessibility settings configuration
- Progress tracking through 4-step onboarding process

### 💬 Communication Hub
- **Sign Language Translator** with video input capability (simulated)
- **Real-time Speech-to-Text** transcription using browser API
- **Text-to-Speech** with voice customization and reading speed control
- Saved phrases library with categorization and usage tracking
- Communication history with export options
- Adjustable text size, contrast, and reading speed

### 🗺️ Accessibility Mapping
- Interactive map interface (ready for Google Maps integration)
- Search for accessible locations near you
- Filters for accessible features (ramps, elevators, braille, hearing loops, parking)
- User-contributed accessibility reviews and ratings
- Route planning with accessibility considerations
- Location details with features clearly highlighted

### 🎓 Learning Center
- Interactive skill-building courses
- Sign language tutorials with difficulty levels
- Progress tracking and achievement system
- Course categories: Sign Language, Daily Skills, Technology
- Certificate earning system
- Practice exercises with feedback

### 👥 Community Support
- Forums categorized by disability type and topics
- Discussion threads with replies and likes
- Pinned posts and expert-verified content
- Event calendar for local and virtual accessibility events
- Resource directory (services, equipment, financial assistance)
- Success stories and testimonials

### 📋 Task Management
- Create and manage assistance requests
- **Categories**: Documentation, Transportation, Medical, Shopping, Social, Other
- **Priority levels**: Low, Medium, High, Urgent
- **Status tracking**: Pending, In Progress, Completed, Cancelled
- Due dates and location tracking
- Visual statistics dashboard
- Filter tasks by status

### 🚨 Emergency Tools
- One-touch emergency contacts with direct call functionality
- Quick access to emergency services (911, Crisis Hotline, Poison Control)
- Medical information card for first responders
- Location sharing capabilities
- Emergency contact management
- Quick action buttons for alerts

### ⚙️ Comprehensive Settings
- Profile management (name, email)
- Disability needs customization with multi-select
- Appearance controls (text size: small/medium/large/extra-large)
- Contrast options (normal/high/low)
- Color scheme (light/dark/auto)
- Accessibility features toggle:
  - Text-to-Speech
  - Speech-to-Text
  - Voice Navigation
  - Haptic Feedback
  - Simplified Mode
  - Animations
- Reading speed adjustment (slow/medium/fast)
- Privacy and notification settings

## 🎨 Design Highlights

- **Lively & Personality-Rich UI**: Vibrant gradients, playful emojis, and engaging animations
- **High Accessibility Standards**: WCAG 2.1 compliance with focus on inclusivity
- **Clean & User-Friendly**: Intuitive navigation with clear visual hierarchy
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Fade-in, slide-up, and pulse effects (respects `prefers-reduced-motion`)
- **High Contrast Support**: Optimized for users with visual impairments
- **Focus Indicators**: Clear focus states for keyboard navigation
- **Touch-Friendly**: Large touch targets (minimum 44×44 pixels)

## 🛠️ Technology Stack

- **Frontend**: React 18.2 with TypeScript 5.2
- **Build Tool**: Vite 5.0 for fast development and optimized builds
- **Styling**: Tailwind CSS 3.3 with custom design system
- **Routing**: React Router v6.20
- **Icons**: Lucide React (modern, accessible icon library)
- **Animations**: Framer Motion 10.16 (smooth, performant animations)
- **State Management**: React Context API with localStorage persistence
- **Accessibility**: Built-in ARIA labels, semantic HTML, keyboard navigation, screen reader support

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd inclusive-accessibility-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🚀 Getting Started

1. **First Launch**: The app displays a beautiful splash screen with the AccessAll logo
2. **Onboarding**: Complete the 4-step onboarding process:
   - **Step 1**: Welcome introduction with app features
   - **Step 2**: Personal information (name, email)
   - **Step 3**: Disability type selection (can select multiple)
   - **Step 4**: Accessibility preferences setup
3. **Dashboard**: Access your personalized dashboard with features tailored to your needs
4. **Explore Features**: Navigate through Communication Hub, Accessibility Map, Learning Center, Community, Tasks, and Emergency Tools

## 🎯 Key User Flows

### Creating a Task/Request
1. Click "New Task" from Dashboard or Tasks page
2. Enter task title and description
3. Select category (e.g., Documentation, Transportation, Medical)
4. Set priority level (Low, Medium, High, Urgent)
5. Add location and due date (optional)
6. Click "Create Task"
7. Track task status and mark as complete when done

### Using Communication Features
1. Navigate to Communication Hub from the dashboard
2. Choose tab: Sign Language, Text-to-Speech, Speech-to-Text, or Saved Phrases
3. For Text-to-Speech: Enter text, adjust reading speed, and click "Speak Text"
4. For Speech-to-Text: Click the microphone button and start speaking
5. Save frequently used phrases for quick access

### Finding Accessible Locations
1. Open Accessibility Map from the dashboard
2. Use search bar to find specific locations
3. Filter by accessibility features (wheelchair ramp, elevator, braille, etc.)
4. View location details, ratings, and reviews
5. Plan routes with accessibility considerations

## ♿ Accessibility Features by Disability Type

### Visual Impairments 👁️
- Screen reader optimization with ARIA labels
- High contrast mode
- Text-to-speech functionality
- Large text options (extra-large available)
- Voice navigation
- Audio descriptions

### Hearing Impairments 👂
- Sign language translator
- Speech-to-text captions
- Visual notifications
- Vibration alerts
- Text-based communication
- Video call support (ready for integration)

### Mobility Impairments ♿
- Voice control capabilities
- Large touch targets (44×44 pixels minimum)
- Accessible route planning
- Wheelchair-friendly location finder
- One-handed mode support
- Keyboard navigation

### Cognitive Impairments 🧠
- Simplified interface option
- Easy-read mode with supporting graphics
- Visual aids and icons
- Task reminders and organization
- Step-by-step guides
- Reduced distractions mode

### Speech Impairments 💬
- Text-to-speech communication
- Saved phrases library with categories
- Symbol-based communication support
- Typing assistance
- Voice synthesis
- Quick message templates

### Multiple Disabilities 🌟
- All accessibility features combined
- Fully customizable interface
- Adaptive technology support
- Personalized assistance
- Multi-modal communication options
- Comprehensive support system

## 📱 Browser Support

- ✅ Chrome/Edge (latest) - Full support
- ✅ Firefox (latest) - Full support
- ✅ Safari (latest) - Full support
- ✅ iOS Safari - Full support
- ✅ Chrome Mobile - Full support

### Browser API Features
- **Speech Synthesis API**: Text-to-speech functionality
- **Web Speech API**: Speech recognition for speech-to-text
- **Local Storage API**: Data persistence
- **Geolocation API**: Location services (ready for implementation)

## 🔐 Data Privacy & Security

- All user data is stored locally in browser localStorage
- No data is sent to external servers (in current version)
- Users have full control over their disability information
- Emergency contacts and medical info are securely stored locally
- Granular privacy controls available in settings
- No tracking or analytics in current version

## 🎨 Customization Options

### Text Size
- Small (14px)
- Medium (16px) - Default
- Large (20px)
- Extra Large (24px)

### Contrast Levels
- Normal - Standard contrast ratios
- High - Enhanced contrast for better visibility
- Low - Reduced contrast for light sensitivity

### Color Schemes
- Light - Default theme with light backgrounds
- Dark - Coming soon
- Auto - System preference detection

### Reading Speed
- Slow (0.8x speed)
- Medium (1.0x speed) - Default
- Fast (1.2x speed)

## 🌈 Future Enhancements

- [ ] Backend API integration for data synchronization across devices
- [ ] Google Maps API integration for real-time accessibility mapping
- [ ] Video-based sign language recognition using AI/ML
- [ ] Push notifications for tasks and community updates
- [ ] Multi-language support (Spanish, French, etc.)
- [ ] Full dark mode theme
- [ ] Offline functionality with service workers
- [ ] Integration with assistive devices and wearables
- [ ] Real-time community chat
- [ ] Augmented reality for navigation assistance
- [ ] Voice assistant integration (Alexa, Google Assistant)
- [ ] Blockchain-verified accessibility reviews

## 🤝 Contributing

This is an open-source accessibility project. Contributions are welcome! Please ensure:
- Code follows accessibility best practices (WCAG 2.1 AA minimum)
- New features include proper ARIA labels and semantic HTML
- UI changes maintain high contrast ratios (4.5:1 minimum)
- Test with keyboard navigation and screen readers
- Add TypeScript types for all new code
- Write clear commit messages

### Development Guidelines
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Test accessibility with keyboard and screen reader
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📄 License

This project is created for educational and accessibility advocacy purposes. Feel free to use, modify, and distribute with proper attribution.

## 💡 Acknowledgments

Built with ❤️ to empower individuals with disabilities and create a more inclusive digital world.

### Special Thanks To
- The disability community for inspiration and guidance
- Open-source contributors and accessibility advocates
- Organizations working towards digital accessibility
- Everyone testing and providing feedback

## 📞 Support & Feedback

For issues, suggestions, or feedback:
- Open an issue on GitHub
- Contact the development team
- Join our community forums

---

**AccessAll** - Empowering Accessibility for Everyone 🌟

*"Accessibility is not a feature, it's a fundamental right."*
