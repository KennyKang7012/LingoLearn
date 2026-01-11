# Research: LingoLearn Prototype

**Feature**: `001-lingolearn-prototype`

## Decisions

### State Management: Zustand

- **Decision**: Use Zustand for global state (vocabulary data, user progress).
- **Rationale**: User explicitly requested React Context or Zustand. Zustand is chosen over Context for better performance (selectors prevent unnecessary re-renders) and simpler boilerplate, which aligns with the "Performance Excellence" constitution principle.
- **Alternatives**: React Context (simpler but potential re-render issues with frequent updates like quiz timers), Redux (too complex for prototype).

### Animation: Framer Motion

- **Decision**: Use Framer Motion for gestures and transitions.
- **Rationale**: User request. It provides robust gesture support (essential for the card swipe feature) and declarative animations which fit the React mental model.
- **Alternatives**: React Spring (more physics-based but steeper curve), CSS Transitions (insufficient for complex drag/swipe gestures).

### Virtualization: react-window

- **Decision**: Use `react-window` for the vocabulary list.
- **Rationale**: User request & Constitution requirement. Essential for mobile performance when rendering large lists.
- **Alternatives**: `react-virtualized` (heavier, older), browser native `content-visibility` (less inconsistent support).

### Storage: LocalStorage Wrapper

- **Decision**: Custom hook wrapping `localStorage` with sync to Zustand.
- **Rationale**: Offline-first requirement. Simple key-value store is sufficient for the prototype's JSON data.
- **Alternatives**: IndexedDB (overkill for prototype strings/JSON), SQLite (WASM - too heavy).

## Unknowns Resolved

- **Audio Source**: Web Speech API (Synthesis) decided in clarifications. No external assets needed.
- **Mock Data Update**: "Pull to refresh" mimics data fetch but just reloads/shuffles local mock data.
