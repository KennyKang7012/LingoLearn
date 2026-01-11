# Tasks: LingoLearn Prototype

**Feature**: `001-lingolearn-prototype`

## Implementation Strategy
- **Phase 1 (Setup)**: Initialize project with React, Chakra UI, and basic routing.
- **Phase 2 (Foundation)**: Implement core stores (Zustand) and mock data services to unblock UI work.
- **Phase 3+ (Stories)**: Build features in priority order (Card Deck -> Quiz -> Progress -> Responsive).
- **Parallelism**: UI components can be built in parallel with logic hooks after contracts are defined.

## Dependencies
1. Setup -> Foundation
2. Foundation -> US1 (Vocab) -> US2 (Quiz) & US3 (Progress)
3. US4 (Responsive) cuts across all, but specific UI adjustments can be done last.

## Phase 1: Setup & Configuration
- [x] T001 Initialize Vite React project with TypeScript `npm create vite@latest . -- --template react-ts` <!-- id: 100 -->
- [x] T002 Install dependencies: `npm i @chakra-ui/react @emotion/react @emotion/styled framer-motion zustand react-window react-router-dom` <!-- id: 101 -->
- [x] T003 Configure Chakra UI Theme (Warm Blue-Green palette, custom breakpoints) in `src/theme/index.ts` <!-- id: 102 -->
- [x] T004 Create Global App Shell (TopNav + BottomTabs/Sidebar layout skeleton) in `src/components/layout/AppShell.tsx` <!-- id: 103 -->
- [x] T005 Setup App entry point with Providers in `src/main.tsx` <!-- id: 104 -->

## Phase 2: Foundation (Blocking US1-US4)
- [x] T006 Define shared TypeScript interfaces (from `contracts/types.ts`) in `src/types/index.ts` <!-- id: 105 -->
- [x] T007 [P] Create mock data generator (Vocab list, Quiz questions) in `src/data/mock.ts` <!-- id: 106 -->
- [x] T008 [P] Implement `useVocabStore` (Zustand) for loading/managing cards in `src/store/useVocabStore.ts` <!-- id: 107 -->
- [x] T009 [P] Implement `useProgressStore` (Zustand) with LocalStorage persistence in `src/store/useProgressStore.ts` <!-- id: 108 -->

## Phase 3: User Story 1 - Core Vocabulary Learning (P1)
**Goal**: Users can browse vocabulary cards, flip them for meaning, hear pronunciation, and swipe to the next word.
**Independent Test**: Launch app, see list, tap to flip, swipe to next.

- [x] T010 [US1] Create `FlashCard` component with flip animation in `src/components/learning/FlashCard.tsx` <!-- id: 109 -->
- [x] T011 [US1] Implement `useAudio` hook with Web Speech API in `src/hooks/useAudio.ts` <!-- id: 110 -->
- [x] T012 [US1] Create `CardDeck` component with Framer Motion swipe gestures in `src/components/learning/CardDeck.tsx` <!-- id: 111 -->
- [x] T013 [US1] Integrate `FlashCard` and `CardDeck` into `PracticePage` in `src/pages/PracticePage.tsx` <!-- id: 112 -->
- [x] T014 [US1] Implement virtual scrolling list view for "All Words" mode in `src/components/learning/VocabList.tsx` <!-- id: 113 -->

## Phase 4: User Story 2 - Practice Quiz (P2)
**Goal**: Users can take a quiz with various question types and receive immediate feedback.
**Independent Test**: Start quiz, answer questions, see results.

- [x] T015 [US2] Create reuseable `QuizOption` component (Choice/Fill-in UI) in `src/components/quiz/QuizOption.tsx` <!-- id: 114 -->
- [x] T016 [US2] Implement `QuizEngine` hook (timer, score tracking, next question logic) in `src/hooks/useQuizEngine.ts` <!-- id: 115 -->
- [x] T017 [US2] Create `QuizSession` component to orchestrate the quiz flow in `src/components/quiz/QuizSession.tsx` <!-- id: 116 -->
- [x] T018 [US2] Create `QuizResult` component (Score summary, "Back to Deck" button) in `src/components/quiz/QuizResult.tsx` <!-- id: 117 -->
- [x] T019 [US2] Integrate Quiz mode into the main navigation flow <!-- id: 118 -->

## Phase 5: User Story 3 - Progress Tracking (P3)
**Goal**: Users can view their learning streaks and statistics.
**Independent Test**: Check "Progress" tab updates after quiz.

- [x] T020 [US3] Create `DailyStatsChart` component (reusable bar/line chart using CSS/SVG or simple lib) in `src/components/profile/StatsChart.tsx` <!-- id: 119 -->
- [x] T021 [US3] Create `StreakBadge` component in `src/components/profile/StreakBadge.tsx` <!-- id: 120 -->
- [x] T022 [US3] Assemble `ProgressPage` showing stats, items learned, and badges in `src/pages/ProgressPage.tsx` <!-- id: 121 -->

## Phase 6: User Story 4 - Responsive Navigation (P1/Polish)
**Goal**: Optimized layout for Mobile vs Desktop.
**Independent Test**: Resize window, verify layout switch.

- [x] T023 [US4] Refine `AppShell` to switch between `BottomTabs` (Mobile) and `Sidebar` (Desktop) using Chakra `useBreakpointValue` <!-- id: 122 -->
- [x] T024 [US4] Implement 3-column layout for Desktop (Sidebar | Main | Details) in `src/components/layout/DesktopLayout.tsx` <!-- id: 123 -->

## Phase 7: Polish & Final Review
- [x] T025 Audit implicit accessibility (ARIA labels on icon buttons) <!-- id: 124 -->
- [x] T026 Mobile testing (verify tap targets > 44px) <!-- id: 125 -->
- [x] T027 Performance Check (React DevTools) <!-- id: 126 -->
- [x] T028 Code cleanup (remove unused imports/comments) <!-- id: 127 -->

## Phase 8: Dark Mode, Admin Center & Vocabulary Expansion
- [x] T029 Configure Chakra UI v3 for Dark Mode support with persistent state <!-- id: 149 -->
- [x] T030 Expand mock vocabulary to 150+ realistic words with phonetic/category <!-- id: 150 -->
- [x] T031 Implement AdminPage for manual word entry with Zustand persistence <!-- id: 151 -->
- [x] T032 Connect Dark Mode toggle in SettingsPage using custom useColorMode hook <!-- id: 152 -->

## Phase 9: UI Refinements & User Experience
- [x] T033 Implement dynamic font scaling in FlashCard to prevent word overflow <!-- id: 157 -->
- [x] T034 Standardize font size breakpoints for consistent visual display <!-- id: 160 -->
- [x] T035 Enhance Dashboard interactivity for Category cards and "View All" <!-- id: 158 -->

## Notes
