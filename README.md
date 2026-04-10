# Portfolio

A modern portfolio website built with React, TypeScript, Vite, and Tailwind CSS.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Production Build

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # UI components
│   └── ui/        # Reusable shadcn/ui components
├── pages/         # Page components
├── hooks/         # Custom React hooks
├── lib/           # Utility functions
├── App.tsx        # Main application component
├── main.tsx       # Entry point
└── index.css      # Global styles
```

## Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Shadcn/UI** - Component library
- **Framer Motion** - Animations
- **Wouter** - Lightweight routing

## Deployment

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Configure build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Deploy

The site will be live in minutes. All routing is configured for SPA (Single Page Application).

## License

© 2026 Mubeen Charoliya. All rights reserved.
