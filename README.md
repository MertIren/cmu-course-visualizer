# Course Visualizer

An interactive web app that visualizes CMU course prerequisite chains as a directed graph.

## Features

- Search for CMU courses and visualize their prerequisite relationships
- Interactive graph with zoom, pan, and node selection
- Course details side panel
- Data sourced from the [ScottyLabs Course API](https://course.apis.scottylabs.org)

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — build tool
- **React Flow** (`@xyflow/react`) — graph rendering
- **Dagre** — graph layout algorithm
- **Zustand** — state management
- **TanStack Query** — data fetching
- **Tailwind CSS** — styling

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run test` | Run unit tests |
| `npm run lint` | Run ESLint |
