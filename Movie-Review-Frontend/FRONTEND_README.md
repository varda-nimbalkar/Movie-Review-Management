# 🎬 CineReview - Netflix-Style Movie Review Platform

## ✨ Features Implemented

### 🎨 Dark Cinema UI Theme
- **Color Palette**: Warm orange (#FF6B35) primary accent instead of Netflix red
- **Gold Accents**: For ratings and premium elements (#FFD700)
- **Glassmorphism**: Semi-transparent cards with backdrop blur effects
- **Smooth Animations**: Fade-in, scale-in, and float animations
- **Responsive Design**: Mobile-first approach with breakpoints

### 🔐 Authentication System (Complete)
- **Login Page**: Dark-themed with glassmorphism effects
- **Register Page**: Password strength indicator, validation
- **Auth Context**: Global state management with React Context
- **Protected Routes**: Route guards for authenticated users
- **JWT Storage**: Secure sessionStorage implementation
- **API Integration**: Connected to FastAPI backend

### 🎯 UI Components

#### Navigation
- **Fixed Navbar**: Transparent on scroll with glassmorphism
- **Search Bar**: Slide-down search overlay
- **Mobile Menu**: Responsive hamburger menu
- **User Profile**: Inline profile with logout

#### Home Page
- **Hero Section**: Netflix-style banner with gradient overlays
- **Category Rows**: Horizontal scrolling movie carousels
- **Genre Cards**: Interactive genre selection grid
- **Stats Section**: Platform statistics with glassmorphism
- **CTA Section**: Call-to-action for non-authenticated users

#### Movie Components
- **MovieCard**: Hover effects, rating badge, quick actions
- **CategoryRow**: Horizontal scroll with navigation arrows
- **GenreCard**: Click-to-filter genre cards
- **Hero**: Featured movie banner with meta information

### 🎨 Design System

#### Colors
```css
Primary (Orange): #FF6B35
Gold: #FFD700
Dark Background: #0F0F0F
Dark Cards: #1F1F1F
```

#### Typography
- Headings: Extrabold, large sizes
- Body: Gray-300 for readability on dark
- Accents: Primary/Gold gradients

#### Components
- **Buttons**: Gradient backgrounds with hover effects
- **Cards**: Glass effect with border glow on hover
- **Inputs**: Dark themed with focus rings
- **Badges**: Rounded with background colors

## 🚀 Quick Start

### Prerequisites
```bash
Node.js 18+
npm or yarn
Backend running on http://localhost:8000
```

### Installation
```bash
cd frontend
npm install
npm run dev
```

Visit: `http://localhost:3000`

## 📁 Project Structure

```
frontend/src/
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.jsx      # Route guard
│   ├── layout/
│   │   ├── Navbar.jsx              # Navigation with search
│   │   └── Footer.jsx              # Footer component
│   └── movies/
│       ├── Hero.jsx                # Featured movie banner
│       ├── MovieCard.jsx           # Individual movie card
│       ├── CategoryRow.jsx         # Horizontal scroll row
│       └── GenreCard.jsx           # Genre selection card
├── contexts/
│   └── AuthContext.jsx             # Global auth state
├── pages/
│   ├── auth/
│   │   ├── Login.jsx               # Login page
│   │   └── Register.jsx            # Registration page
│   └── Home.jsx                    # Landing page
├── services/
│   └── authService.js              # API calls
├── App.jsx                         # Main app component
├── index.css                       # Global styles
└── main.jsx                        # Entry point
```

## 🔌 Backend Integration

### API Endpoints Used
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Authentication Flow
1. User logs in/registers
2. Backend returns JWT token + user data
3. Token stored in sessionStorage
4. Token sent with all API requests via axios interceptor
5. Auto-logout on token expiry (30 min)

## 🎯 Next Steps (To Build)

### Phase 1: Core Features
- [ ] Movie listing page with pagination
- [ ] Movie detail page with reviews
- [ ] Write review modal
- [ ] User profile page
- [ ] Search functionality

### Phase 2: Advanced Features
- [ ] Review reactions (like/dislike)
- [ ] User following system
- [ ] Watchlist functionality
- [ ] Movie recommendations
- [ ] Advanced filters

### Phase 3: Admin Features
- [ ] Admin dashboard
- [ ] Movie management (CRUD)
- [ ] User management
- [ ] Review moderation
- [ ] Analytics

## 🎨 Design Highlights

### Glassmorphism Cards
```css
.glass {
  background: rgba(31, 31, 31, 0.4);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(67, 67, 67, 0.5);
}
```

### Gradient Buttons
```css
.btn-primary {
  background: linear-gradient(135deg, #FF6B35 0%, #F54D1A 100%);
  box-shadow: 0 0 20px rgba(255, 107, 53, 0.4);
}
```

### Smooth Transitions
```css
transition: all 300ms ease-in-out;
transform: scale(1.05);
```

## 📱 Responsive Breakpoints

- **Mobile**: 0-640px
- **Tablet**: 640-1024px
- **Desktop**: 1024px+

## 🧪 Test Credentials

```
Email: aditya.p1@test.com
Password: SecurePass123
```

## 🛠️ Technologies Used

- **React 18** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **React Hook Form** - Form handling
- **Zod** - Validation
- **Axios** - HTTP client
- **JWT Decode** - Token handling
- **Lucide React** - Icons

## 🎬 Live Demo

1. Start backend: `http://localhost:8000`
2. Start frontend: `npm run dev`
3. Visit: `http://localhost:3000`

## 📝 Notes

- **Security**: JWT tokens stored in sessionStorage (cleared on browser close)
- **Token Expiry**: 30 minutes (configurable in backend)
- **CORS**: Enabled for localhost development
- **API Docs**: `http://localhost:8000/docs`

## 🤝 Contributing

This project is set up for collaborative development:

- Person 1: Auth pages ✅ (COMPLETED)
- Person 2: Admin pages (TODO)
- Person 3: Movie pages (TODO)
- Person 4: Review components (TODO)

## 📄 License

MIT License - Feel free to use for learning/projects

---

**Built with ❤️ using React & FastAPI**
