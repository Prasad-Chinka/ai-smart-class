# AI Smart Classroom

A full-featured classroom management app with AI assistant and image attachment manager.

## Features
- **Dashboard** — Overview stats and recent activity
- **Image Manager** — Upload, tag, filter, and manage images; drag-and-drop support
- **Assignments** — Create assignments and attach images to them
- **Students** — Student roster with progress tracking
- **AI Assistant** — Chat with Claude AI for quiz generation, lesson summaries, and more

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open http://localhost:5173

### 3. Build for production
```bash
npm run build
```

## Project Structure
```
src/
  App.jsx / App.css         — Root layout and global styles
  main.jsx                  — React entry point
  components/
    Sidebar.jsx / .css      — Navigation sidebar
  pages/
    Dashboard.jsx / .css    — Home dashboard
    ImageManager.jsx / .css — Image upload and management
    Assignments.jsx / .css  — Assignment creation
    Students.jsx / .css     — Student roster
    AIAssistant.jsx / .css  — Claude AI chat
```

## Tech Stack
- React 18
- Vite
- Anthropic Claude API (for AI Assistant)
