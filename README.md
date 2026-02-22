# LLD Design Lab — Frontend

React.js frontend for the LLD Design Lab platform.  
Premium dark-themed UI with Monaco code editor, live code execution, and AI-powered code review.

## Tech Stack
- **React 19** + **Vite 6**
- **Monaco Editor** for code editing
- **React Router** for navigation
- **Axios** for API calls

## Local Development

```bash
npm install
npm run dev
```

> Start the Spring Boot backend first at `http://localhost:8080`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `""` (uses Vite proxy in dev) |

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [Vercel](https://vercel.com) → **Add New Project**
3. Import your GitHub repo
4. Settings: Framework = Vite, Build = `npm run build`, Output = `dist`
5. Set env var: `VITE_API_URL` = `https://your-backend.onrender.com`
6. Deploy!

## Project Structure

```
src/
├── api.js                # API service layer
├── App.jsx               # Root + routing
├── main.jsx              # Entry point
├── index.css             # Full design system
├── components/
│   ├── Navbar.jsx
│   ├── DifficultyBadge.jsx
│   ├── AiRating.jsx
│   └── OutputPanel.jsx
└── pages/
    ├── ProblemList.jsx    # Home — problem listing
    └── Workspace.jsx      # Code editor workspace
```
