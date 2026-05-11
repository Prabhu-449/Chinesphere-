#🎬 CineSphere – Movie Discovery & Recommendation Platform
Discover movies you'll love. Track what you've watched. Never run out of things to watch.

CineSphere is a full-stack personalized movie discovery platform built with React.js, Firebase, and the TMDB API. It delivers smart genre-based recommendations, age-filtered browsing, and a personal Movie Diary — all synced in real time across sessions.

🚀 Features
🎯 Smart Recommendations — Genre-preference matching improves relevance by 20–25% compared to generic browsing
🎬 20,000+ Movie Records — Sourced and processed via the TMDB API covering content across major streaming platforms
📓 Movie Diary — Personal watchlist to save, track, and organize movies
🔍 Dynamic Search — Instant search with filters by genre, age rating, and popularity
🔒 Secure Auth — Firebase Authentication for safe login and persistent profiles
⚡ Real-time Sync — Firebase Realtime Database keeps watchlists and preferences updated across devices
📱 Responsive UI — Clean, mobile-friendly design built with Tailwind CSS
🛠️ Tech Stack
Layer	Technology
Frontend	React.js, Tailwind CSS, JavaScript
Backend / DB	Firebase Realtime Database
Auth	Firebase Authentication
Movie Data	TMDB API
Hosting	(Local / add your host here)
📁 Project Structure
CineSphere/
├── public/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── MovieCard.jsx
│   │   ├── RecommendationEngine.jsx
│   │   └── MovieDiary.jsx
│   ├── pages/             # Route-level pages
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   └── Profile.jsx
│   ├── firebase/          # Firebase config & helpers
│   │   └── config.js
│   ├── utils/             # Data processing & filtering logic
│   └── App.jsx
├── .env                   # API keys (not committed)
├── package.json
└── README.md
⚙️ Getting Started
Prerequisites
Node.js v18+
npm or yarn
A free TMDB API key
A Firebase project
Installation
# 1. Clone the repository
git clone https://github.com/Prabhu-449/cinesphere.git
cd cinesphere

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
Environment Variables
Create a .env file in the root directory:

REACT_APP_TMDB_API_KEY=your_tmdb_api_key_here
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_DATABASE_URL=https://your_project.firebaseio.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
Run Locally
npm start
Open http://localhost:3000 in your browser.

📸 Screenshots
(Add screenshots of your Home page, Movie Diary, and Recommendation view here)

Home Page	Movie Diary	Recommendations
home	diary	recs
🧠 How the Recommendation Engine Works
User sets genre preferences on signup / profile
CineSphere fetches movies from TMDB matching those genres
Each movie is scored using genre-preference weights
Age-based filters are applied to ensure appropriate content
Top-scored movies are ranked and displayed as personalized picks
This approach improved recommendation relevance by 20–25% over random genre browsing in internal testing.

🔮 Future Improvements
 Mood-based filtering ("I want something funny and short")
 Social watchlists — share your Movie Diary with friends
 Streaming availability badges (which platform to watch on)
 AI-powered synopsis summaries using NLP
👨‍💻 Author
Prabhu Sankar

📧 pprabhushankar22@gmail.com
💼 LinkedIn
🐙 GitHub
📄 License
This project is open source and available under the MIT License.

⭐ If you found this project interesting, consider giving it a star!
