# 🚀 CareerGPT - Personalized Career Roadmap Generator

## 🎯 What Is This?

CareerGPT is a hackathon-ready application that generates hyper-personalized 18-month career roadmaps. Unlike generic chatbots that tell everyone to "learn Python," CareerGPT accounts for:

- Your actual location and salary expectations
- Real constraints (can't relocate? low risk tolerance?)
- Specific monthly action plans - not generic advice
- Companies actively hiring in your region

## ⚡ Quick Start

### Installation

```bash
# Navigate to the project folder
cd careergpt

# Install dependencies
npm install

# Run development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
careergpt/
├── src/
│   ├── App.jsx          # Main application (assessment + roadmap)
│   ├── main.jsx         # React entry point
│   └── index.css        # All styling (Tailwind-inspired)
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## ✨ Features

### 1. Smart 5-Minute Assessment
- Skills, interests, and life constraints
- Location-aware recommendations
- Risk tolerance and time commitment

### 2. AI-Powered Roadmap
- 3-stage career progression (0-3mo, 6-12mo, 12-18mo)
- Realistic salary projections for your location
- Companies actively hiring in your area
- Skills prioritized by ROI

### 3. This Month Action Plan (The Hook!)
- Week-by-week breakdown with specific tasks
- Explains why each action matters
- Not generic "learn a skill" - actual projects to build

## 🔧 Technical Details

### Tech Stack
- **React 18** - Modern hooks-based UI
- **Vite** - Lightning-fast dev server
- **Lucide React** - Beautiful icons
- **CSS** - Custom Tailwind-inspired styling
- **No backend required** - Works client-side

### API Integration (Optional)

The app currently uses **demo data** for easy presentation. To enable real AI-powered roadmaps:

1. Get an API key from https://console.anthropic.com
2. Open `src/App.jsx`
3. Find the `generateRoadmap` function (around line 170)
4. **Uncomment the API code block** (it's marked with comments)
5. Add your API key where it says `'YOUR_API_KEY_HERE'`

```javascript
headers: {
  'Content-Type': 'application/json',
  'anthropic-version': '2023-06-01',
  'x-api-key': 'sk-ant-your-key-here'  // Add your key
}
```

### Demo Mode

The app works perfectly without an API key using high-quality demo data. This is **ideal for hackathon demos** because:
- No network dependencies
- Instant results
- Judges see the full experience
- No API costs during presentation

## 🎨 Customization

### Change Colors

Edit `src/index.css` line 9:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
/* Change hex codes to your brand colors */
```

### Add Skills/Interests

Edit `src/App.jsx` around line 21:
```javascript
const skillOptions = [
  'JavaScript', 'Python', 'Your New Skill', ...
];
```

### Modify Roadmap Content

Edit the `getDemoRoadmap` function in `src/App.jsx` (around line 49) to customize the example roadmap.

## 🐛 Troubleshooting

### Port Already in Use?
```bash
# Kill the process on port 5173
npx kill-port 5173

# Or use a different port
npm run dev -- --port 3000
```

### Install Errors?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors?
Make sure you're using Node.js 16 or higher:
```bash
node --version  # Should be v16+ or v18+
```

### CSS Not Loading?
Check that `src/index.css` is imported in `src/main.jsx`:
```javascript
import './index.css'  // This line must exist
```

## 🚀 Deployment Options

### Vercel (Recommended - 30 seconds)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Run `npm run build`
2. Upload the `dist/` folder to Netlify
3. Done!

### GitHub Pages
```bash
npm run build
# Push dist/ folder to gh-pages branch
```

## 🏆 Hackathon Pitch

**The Problem:** Career advice is generic. ChatGPT tells everyone to become a PM or data scientist, regardless of location, constraints, or circumstances.

**The Solution:** CareerGPT generates constraint-aware roadmaps that respect:
- Location (salary data for YOUR city)
- Life constraints (can't relocate? we adjust)
- Financial risk (need stable income? we respect that)
- Time availability (only 5 hours/week? we adapt)

**The Hook:** The "This Month" section breaks down Week 1, 2, 3, 4 actions. This specificity is what makes judges say "I wish this existed when I started my career."

**Market Size:** 3 billion people without access to career coaches.

**Monetization:**
- B2C: $5-10/month for individuals
- B2B: Talent development platform for companies
- Premium: 1-on-1 mentor matching

**Why We'll Win:**
- Solves real pain (career anxiety)
- Clear differentiation from ChatGPT
- Obvious revenue model
- Emotional connection with judges
- Scope-creep proof (one complete flow)

## 📊 Key Demo Points

1. **Start:** Beautiful landing page that explains the value prop
2. **Assessment:** Quick 5-minute form (shows you understand UX)
3. **Loading:** Professional loading state (builds anticipation)
4. **Roadmap:** Comprehensive view with salary projections, timeline, and specific actions
5. **This Month:** The "wow" moment - absurdly specific weekly tasks

## 🎯 Win Conditions

Judges should leave thinking:
1. "I wish this existed when I was starting out"
2. "This is obviously worth $10/month"
3. "The AI actually understands constraints"

## 💡 Future Features (For Discussion)

- User authentication (Firebase/Supabase)
- Save and track progress on roadmaps
- Email weekly reminders for action items
- Real mentor matching with user database
- Job board integration (live company data)
- Mobile app (React Native)
- Analytics dashboard (track user progress)

## 📝 License

MIT License - Use this for hackathons, learning, or production!

## 🙏 Credits

Built with ❤️ for hackathons that solve real problems.

---

## 🔥 Quick Tips for Your Demo

1. **Open multiple browser tabs** with different user profiles pre-filled
2. **Have a backup** - take screenshots in case WiFi fails
3. **Tell a story** - "Meet Priya, she's in Bangalore, can't relocate..."
4. **Show the 'This Month' section first** - it's your hook
5. **Be ready to discuss monetization** - judges always ask

**Good luck! 🚀**
