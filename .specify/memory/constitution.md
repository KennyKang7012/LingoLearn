<!-- Sync Impact Report
Version: 0.0.0 -> 1.0.0
Modified Principles: N/A (Initial Creation)
Added Sections: Mobile-First UX, Offline-First Architecture, Aesthetic & Visual Language, Performance Excellence
Templates to Update: N/A
TODOs: None
-->

# LingoLearn Constitution

## Core Principles

### I. Mobile-First UX (NON-NEGOTIABLE)
Design must prioritize mobile usage patterns above all else.
- **Touch Targets**: All interactive elements MUST have a minimum tap area of 44x44px.
- **Gestures**: Utilize natural gestures (swipes, drags) via Framer Motion to enhance interactivity.
- **Viewport**: Layouts must be optimized for vertical mobile screens first.

### II. Offline-First Architecture
The application must remain fully functional without network connectivity.
- **Persistence**: Primary data storage relies on LocalStorage/IndexedDB.
- **Availability**: Core learning features must work zero-latency offline.
- **Sync Strategy**: Cloud sync is an enhancement, not a dependency.

### III. Aesthetic & Visual Language
Maintain a cohesive, calming, and focused visual identity.
- **Palette**: Use a warm blue-green color scheme.
- **Feedback**: Provide immediate visual feedback for user actions.
- **Compliance**: Adhere to iOS Human Interface Guidelines and Android Material Design standards.

### IV. Performance Excellence
Ensure fluid interactions and responsiveness.
- **Virtualization**: Large data sets (e.g., vocabulary lists) MUST use virtual scrolling.
- **Optimization**: Use `React.memo` and efficient state management to prevent wasted renders.
- **Speed**: Animations must run at 60fps; avoid layout trashing.

## Technical Constraints

### Technology Stack
- **Core**: React
- **UI Framework**: Chakra UI (customized for mobile)
- **Animation**: Framer Motion
- **Persistence**: LocalStorage

## Governance

### Amendment Process
This Constitution supersedes all other technical decisions. Any changes to these principles require a formal amendment and version bump. Code reviews must explicitly verify compliance with these principles (e.g., checking button sizes, testing offline mode).

**Version**: 1.0.0 | **Ratified**: 2026-01-11 | **Last Amended**: 2026-01-11
