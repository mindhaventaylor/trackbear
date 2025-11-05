https://agent.minimax.io/chat?id=330727691776176 
myclioapp@gmail.com

# TrackBear - Writing Project Tracker

A comprehensive writing project tracking application that helps writers track their projects, set goals, build habits, and compete with friends.

## Features

- **Project Tracking**: Track words, chapters, pages, scenes, lines, or time
- **Writing Targets**: Set goals with date ranges and track progress
- **Habit Tracking**: Build writing habits with streak counting
- **Leaderboards**: Create private leaderboards to compete with friends
- **Privacy-First**: No ads, no data harvesting, always free

## Tech Stack

- Next.js 14.2.25 (App Router)
- TypeScript
- Tailwind CSS 3.4.1
- React 18.3.1
- Lucide React (icons)
- Mock JSON backend

## Getting Started

### Installation

```bash
cd trackbear
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
pnpm build
pnpm start
```

## Default Test Account

- Username: `gabrielScarpati`
- Email: `gabrielbrsc15@gmail.com`
- Password: `password123`

## Project Structure

```
trackbear/
├── app/                 # Next.js App Router pages
│   ├── api/            # API routes (mock backend)
│   ├── dashboard/      # Dashboard page
│   ├── projects/       # Projects management
│   ├── targets/        # Goals/targets
│   ├── habits/         # Habit tracking
│   ├── leaderboards/   # Competition leaderboards
│   ├── about/          # About page
│   ├── privacy/        # Privacy policy
│   ├── login/          # Login page
│   └── signup/         # Sign up page
├── components/         # Reusable components
├── lib/                # Utilities and types
├── data/               # Mock database (db.json)
└── public/             # Static assets (images)
```

## API Routes

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `/api/projects` - Projects CRUD
- `/api/targets` - Targets CRUD
- `/api/habits` - Habits CRUD
- `/api/leaderboards` - Leaderboards CRUD

## Features by Page

### Homepage
- Hero section with polar bear mascot
- Feature highlights
- Privacy commitment
- Call-to-action sections

### Dashboard
- Overview statistics
- Recent projects
- Active targets
- Quick navigation

### Projects
- Create/view/delete projects
- Multiple tracking methods
- Progress visualization
- Target values

### Targets
- Set writing goals
- Date range selection
- Progress tracking
- "Par for the day" calculation

### Habits
- Daily/weekly habits
- Streak tracking
- Mark completion
- Longest streak display

### Leaderboards
- Create private boards
- Invite friends
- Track period selection
- Competitive rankings

## Deployment

### Vercel (Recommended)

```bash
vercel
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install -g pnpm
RUN pnpm install
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

## Mock Database

The application uses a JSON file (`data/db.json`) for data persistence. In production, replace with a real database like PostgreSQL or MongoDB.

## License

MIT

## Author

Built with care for writers everywhere.
