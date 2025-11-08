# Microbots - Gaming Event Platform 🎮

A production-ready React TypeScript web application with a Minecraft-inspired design theme for managing gaming events, teams, and challenges.

## 🎯 Features

- **User Authentication** - Secure sign up/sign in with JWT tokens
- **QR Code Management** - Display and download personal QR codes
- **Team Management** - Create, manage, and track multiple teams
- **Game Progress Tracking** - Monitor performance across all games
- **Achievement System** - Unlock achievements by completing all games with passing scores
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Minecraft Theme** - Pixelated UI with block-style components

## 🏗️ Tech Stack

- **Framework:** React 19 with TypeScript
- **Build Tool:** Vite
- **Routing:** React Router DOM v6
- **State Management:** Zustand with persist
- **Data Fetching:** TanStack Query (React Query)
- **Forms:** Formik + Yup
- **Styling:** SASS/SCSS with custom Minecraft theme
- **HTTP Client:** Axios
- **UI Components:** Custom Minecraft-themed components
- **Icons:** Lucide React
- **Notifications:** React Hot Toast

## 📁 Project Structure

```
src/
├── assets/              # Static assets (logo, images)
├── config/              # Configuration files (API config)
├── features/            # Feature-based modules
│   ├── auth/           # Authentication (login, signup)
│   ├── home/           # Home page
│   ├── qr/             # QR code display
│   ├── teams/          # Teams management
│   └── results/        # Game results
├── shared/             # Shared resources
│   ├── components/     # Reusable UI components
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Utility functions
│   ├── types/          # TypeScript interfaces
│   └── constants/      # App constants
├── services/           # API services
│   ├── api.service.ts  # Axios instance and interceptors
│   ├── auth.service.ts # Auth API calls
│   ├── team.service.ts # Team API calls
│   ├── game.service.ts # Game API calls
│   └── queries/        # React Query hooks
├── store/              # Zustand stores
├── styles/             # Global SASS styles
│   ├── _variables.scss # Theme variables
│   ├── _mixins.scss    # SASS mixins
│   └── global.scss     # Global styles
└── App.tsx             # Main app component
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- Backend API running (default: `http://localhost:8000/api`)

### Installation

1. Clone the repository
```bash
cd qr-frontend
```

2. Install dependencies
```bash
npm install --legacy-peer-deps
```

3. Configure environment variables
```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env and set your API URL
VITE_API_BASE_URL=http://localhost:8000/api
```

4. Start development server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design System

### Colors
- **Primary:** Orange (#FF8C00), Cyan (#00CED1), Blue (#1E90FF)
- **Success:** Emerald (#50C878)
- **Error:** Redstone (#DC143C)
- **Warning:** Gold (#FFD700)

### Components
All components follow Minecraft design principles:
- Pixelated borders with 3D block effects
- Item frame-style containers
- XP bar-style progress indicators
- Achievement-style modals

## 📱 Pages

### Authentication
- **Sign In** (`/login`) - User login
- **Sign Up** (`/signup`) - User registration

### Main Pages
- **Home** (`/`) - Dashboard with event information
- **My QR Code** (`/qr`) - Display user's QR code
- **Teams List** (`/teams`) - Manage teams
- **Team Details** (`/teams/:id`) - View team progress and results

## 🔐 API Integration

### Base URL
Configured via environment variable: `VITE_API_BASE_URL`

### Endpoints Used
- `POST /register/` - User registration
- `POST /login/` - User authentication
- `POST /logout/` - User logout
- `GET /me/` - Get current user
- `GET /teams/` - List user's teams
- `POST /teams/` - Create team
- `GET /teams/:id/` - Get team details
- `DELETE /teams/:id/` - Delete team
- `GET /games/` - List available games
- `GET /results/` - Get game results

### Authentication
JWT Bearer tokens stored in localStorage via Zustand persist middleware.

## 🎯 Pass/Fail Logic

Teams must complete ALL games with at least 50% score in EACH game to pass:

```typescript
// Passing criteria
- completedGames === totalGames (all games played)
- Each game: pointsScored >= (maxPoints / 2)
```

## 🔧 Development

### Code Quality
- TypeScript strict mode enabled
- ESLint configured
- Component-based architecture
- Type-safe API calls

### Performance
- Route-based code splitting (lazy loading)
- React Query caching
- Optimized re-renders with React.memo where needed

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- WCAG color contrast

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🐛 Troubleshooting

### Dependency Installation Issues
If you encounter peer dependency conflicts:
```bash
npm install --legacy-peer-deps
```

### API Connection Issues
Verify your `.env` file has the correct `VITE_API_BASE_URL`

### Build Errors
Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

## 📄 License

This project is part of the Microbots event platform.

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript for type safety
3. Follow Minecraft design patterns
4. Write clean, documented code
5. Test on multiple screen sizes

---

Built with ⚡ Vite + ⚛️ React + 🎨 Minecraft Theme
