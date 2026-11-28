# Tenzies

A polished, accessible Tenzies dice game built with React and Vite. Roll until all ten dice match, hold the values you want to keep, and try to beat your best time.

## Overview

This project is a refactored, portfolio-ready version of Tenzies with a focus on maintainable code, clean UI design, and smooth interaction. The game logic is separated from the UI, making the codebase easier to extend and ready for future backend integration.

## Features

- **Classic Tenzies gameplay** - Roll 10 dice until all dice are held and show the same value.
- **Hold/unhold dice** - Click or use the keyboard to freeze dice between rolls.
- **Roll animation** - Unheld dice tumble with a 3D-style animation before settling on new values.
- **Game stats** - Tracks elapsed time, roll count, and best time.
- **Persistent best time** - Saves the best time in `localStorage`.
- **Win state** - Displays a win message, launches confetti, and focuses the New Game button.
- **Sound effects** - Roll and win audio feedback using assets in `public/sounds/`.
- **Keyboard accessible** - Fully playable with `Tab`, `Shift+Tab`, `Enter`, and `Space`.
- **Responsive design** - Optimized layout for desktop, tablet, and mobile screens.
- **Reduced motion support** - Respects `prefers-reduced-motion` for animation-sensitive users.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [nanoid](https://github.com/ai/nanoid) - unique die IDs
- [react-confetti](https://github.com/alampros/react-confetti) - win celebration
- [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) - linting

## Project Structure

```text
src/
├── components/
│   ├── dice/
│   │   ├── DiceGrid.jsx
│   │   └── Die.jsx
│   └── game/
│       ├── GameControls.jsx
│       ├── GameHeader.jsx
│       ├── GameStats.jsx
│       └── GameStatus.jsx
├── hooks/
│   ├── useTenzies.js
│   └── useWindowSize.js
├── styles/
│   ├── dice.css
│   ├── game.css
│   └── global.css
├── utils/
│   ├── dice.js
│   └── storage.js
├── App.jsx
└── main.jsx
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (latest LTS recommended)
- npm

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Accessibility

- Dice are semantic buttons with `aria-pressed` and descriptive `aria-label` attributes.
- The win message uses an `aria-live="polite"` region for assistive technology.
- Interactive controls include visible `:focus-visible` styles.
- Animations are reduced when `prefers-reduced-motion` is enabled.

## Architecture Notes

- **Game logic** is centralized in `useTenzies`.
- **UI components** are presentational and receive data/handlers via props.
- **Persistence** is isolated in `storage.js`, making it straightforward to replace `localStorage` with a backend API later.
- **Utilities** handle dice creation and keep game logic reusable.

## Future Improvements

- Add backend support for user accounts and leaderboards.
- Add game history and statistics tracking.
- Add difficulty modes or customizable dice counts.
- Add tests for game logic and UI interactions.
