# ⚡ LLD Design Lab — Frontend

A React.js frontend for the **LLD Design Lab** platform — a premium dark-themed coding environment with Monaco editor, live code execution, and AI-powered code review.

---

## ✨ Features

- 🎨 **Premium Dark Theme** — glassmorphism, gradients, micro-animations
- 📝 **Monaco Code Editor** — VS Code-like editing with syntax highlighting
- 📁 **Multi-file Support** — create, switch, and delete Java files
- ▶️ **Live Code Execution** — compile and run Java code in real-time
- 🤖 **AI Code Review** — get ratings and feedback powered by Gemini AI
- 🔍 **Search & Filter** — find problems by name or difficulty
- 📱 **Responsive** — works on desktop and tablet

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI framework |
| Vite 6 | Build tool & dev server |
| Monaco Editor | Code editing |
| React Router 7 | Client-side routing |
| Axios | API calls |
| Vanilla CSS | Design system (900+ lines) |

---

## ⚙️ Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

> **Prerequisite:** Start the Spring Boot backend first at `http://localhost:8080`

The Vite dev server at `http://localhost:5173` automatically proxies `/api` requests to the backend.

---

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API base URL | `""` (uses Vite proxy in dev) |

---

## 📂 Project Structure

```
src/
├── main.jsx                # Entry point
├── App.jsx                 # Root component + routing
├── api.js                  # Axios API service layer
├── index.css               # Full design system (900+ lines)
├── components/
│   ├── Navbar.jsx          # Top navigation bar
│   ├── DifficultyBadge.jsx # Colored EASY/MEDIUM/HARD badge
│   ├── AiRating.jsx        # Animated SVG rating circle + feedback
│   └── OutputPanel.jsx     # Console / AI Rating tab panel
└── pages/
    ├── ProblemList.jsx      # Home — problem table, search, filters, stats
    └── Workspace.jsx        # Editor — Monaco, file tabs, run/submit
```

---

## 🔗 Related

- **Backend Repo**: [lld-design-lab-backend](https://github.com/ashutosh11019/System-Design-Lab_Backend)
