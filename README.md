# PDX Carts

This is a POC to practice building a React app in Cursor.

## Project details

Portland has a lot of food cart pods. A "pod" is a collection of multiple food carts in a single location. It's a difficult to discover which carts in any given pod are open at any given time. There is minimal information available via Google. Some carts have Facebook or Instagram feeds that may or may not show current information.

This app is still under construction. When it's live, it would allow customers to:

1. Select a participating food cart pod in Portland, by name or location
2. Filter the carts in that pod, either by name or open/closed status
3. View menus, info, and regular hours for each cart
4. Most important: see if they're open **right now**

Cart owners (if they choose to participate) would:

1. Get a site login (username/password)
2. Access a single account screen where they can:
   -  Update menu and regular hours
   -  Add any helpful information
   -  Most important: set their "current status" to open or closed, in real time

Most of the time, a cart's regular posted hours will let customers know if they're open. If you live in Portland, you know that a cart's regular posted hours are only slightly helpful. Carts tend to close if the weather is bad, or if the flow of customers is very slow.

Imagine a single site where customers could find the current status of any food cart in the city! That's the eventual goal of this app. During the build & test phase, I'll use fake accounts to test and verify its function.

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
