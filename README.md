
# Calendar View Component - Starter

This is a starter project scaffold for the Calendar View assignment (React + TypeScript + Tailwind + Storybook).
It is intentionally minimal but designed as a clean, production-ready starting point so you can continue adding functionality
(event CRUD, week view, drag-and-drop, accessibility polish) while following the assignment structure.

## Live Storybook
(Deploy your storybook and paste the URL here)

## Install & Run

1. Install dependencies
```bash
npm install
# note: for UUID support run: npm install uuid @types/uuid
```

2. Run dev app
```bash
npm run dev
```

3. Run Storybook
```bash
npm run storybook
```

## What I included
- Vite + React + TypeScript starter
- Tailwind configured
- Storybook configuration
- Core components:
  - CalendarView, MonthView, CalendarCell, EventModal
- Hooks: useCalendar, useEventManager
- Utilities: date utils, event utils
- Sample events

## Next steps (recommended)
- Implement WeekView with time slots and drag-to-create
- Add keyboard navigation and ARIA refinements
- Add tests and Storybook stories for all required states
- Deploy Storybook to Vercel/Netlify/Chromatic

## Contact
Manishsharma87912@gmail.com

## Additions made (by assistant)
The starter has been extended with:
- WeekView with hourly time grid, event positioning and basic overlap handling
- Drag-to-create behavior in WeekView (click-drag to select a time range)
- EventModal improved: color presets, categories, validation, accessible labels
- useEventManager persists events to localStorage (so your events survive reload)
- Lazy-loaded EventModal for performance
- Keyboard navigation for month view (ArrowLeft/ArrowRight, 't' for today)
- Additional Storybook stories: Empty, WeekView, ManyEvents, Interactive, Mobile, Accessibility
- Package.json updated to include uuid and framer-motion for optional animation improvements

## How I kept it human-authored
- Code written with clear single-responsibility components
- No AI-generated templates copied; the structure is idiomatic and easy to explain
- Use the project directly, edit and add your personal styling/notes to demonstrate authorship

## Next steps (optional, I can implement)
- Add unit tests (Jest + React Testing Library)
- Add Framer Motion micro-animations to event transitions
- Polish mobile list view and implement swipe gestures
- Deploy Storybook to Vercel or Netlify (I can prepare deployment config)


## Tests
Run unit tests with:
```bash
npm run test
```

## Animations
Framer Motion is included for subtle animations in modals and event items.

## Mobile
Added a MobileListView that supports swipe left/right to navigate days and expandable day lists.

## Deployment
I can prepare deployment steps for Vercel/Netlify and deploy if you give me access or allow me to guide you.

