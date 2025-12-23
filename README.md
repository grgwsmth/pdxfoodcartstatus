# PDX Carts

A modern React application built with Vite, featuring SCSS support and a clean development workflow.

## Project Structure

```
pdx-carts/
├── src/              # Source files (HTML, CSS, JavaScript/React)
│   ├── styles/       # SCSS stylesheets
│   └── components/   # React components (create as needed)
├── dist/             # Compiled output (generated on build)
└── index.html        # Entry HTML file
```

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the next available port).

### Build for Production

Compile everything to the `dist` directory:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Features

-  ⚡ **Vite** - Lightning fast build tool and dev server
-  ⚛️ **React 18** - Latest React with modern features
-  🎨 **SCSS** - Full SCSS support with variables and imports
-  📦 **Modern Tooling** - ESLint, source maps, and optimized builds
-  🔥 **Hot Module Replacement** - Instant updates during development

## Development Workflow

1. Write your React components in `src/`
2. Write your SCSS styles in `src/styles/`
3. Use `npm run dev` for development with hot reloading
4. Use `npm run build` to compile to `dist/` for production

## SCSS Setup

Global SCSS variables are available in `src/styles/variables.scss` and are automatically imported via Vite configuration. You can import them in any SCSS file:

```scss
@import "./variables.scss";
```

Or use the variables directly (they're auto-imported via Vite config).
