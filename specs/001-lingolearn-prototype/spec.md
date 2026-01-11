# Feature Specification: LingoLearn Prototype

**Feature Branch**: `001-lingolearn-prototype`
**Created**: 2026-01-11
**Status**: Draft
**Input**: User description: "構建 LingoLearn 應用程式原型，包含介面結構、單字學習、練習測驗、學習進度模組及響應式佈局"

## User Scenarios & Testing

### User Story 1 - Core Vocabulary Learning (Priority: P1)

Users can browse vocabulary cards, flip them for meaning, hear pronunciation, and swipe to the next word.

**Why this priority**: This is the fundamental value proposition of the app. Without this, it's not a language learning app.

**Independent Test**: Can be tested by launching the app and interacting with the card deck offline.

**Acceptance Scenarios**:
1. **Given** the user is on the "Practice" tab, **When** they tap a card, **Then** it flips to reveal the meaning/sentence with a smooth animation.
2. **Given** a visible card, **When** the user taps the speaker icon, **Then** audio plays (Web Speech API).
3. **Given** a card stack, **When** the user swipes left/right, **Then** the current card exits and the next card appears.

---

### User Story 2 - Practice Quiz (Priority: P2)

Users can take a quiz with various question types (Choice, Fill-in, Listening) and receive immediate feedback.

**Why this priority**: Required to reinforce learning and track mastery.

**Independent Test**: Can be tested by entering "Quiz Mode" from the bottom tab.

**Acceptance Scenarios**:
1. **Given** a Multiple Choice question, **When** the user selects an answer, **Then** immediate visual feedback (Green/Red) appears.
2. **Given** a Listening question, **When** audio finishes, **Then** the user can select the matching word.
3. **Given** a complete quiz session, **When** finished, **Then** a summary screen shows accuracy and time taken.

---

### User Story 3 - Progress Tracking (Priority: P3)

Users can view their learning streaks and statistics.

**Why this priority**: Driven by gamification needs to retain users.

**Independent Test**: View the "Progress" tab.

**Acceptance Scenarios**:
1. **Given** the user completes a quiz, **When** they navigate to Progress, **Then** the "Daily Stats" chart updates.
2. **Given** a new day, **When** the user opens the app, **Then** the Streak counter increments or resets based on activity.

---

### User Story 4 - Responsive Navigation (Priority: P1)

Users have an optimized layout depending on their device size.

**Why this priority**: "Mobile-First" is a constitution principle, but Tablet/Desktop support is explicitly requested.

**Independent Test**: Resize browser window or use device emulator.

**Acceptance Scenarios**:
1. **Given** a viewport < 768px, **Then** the app shows a single column with Bottom Tabs.
2. **Given** a viewport 768px-1024px, **Then** the app shows a Sidebar + Main Content (2 cols).
3. **Given** a viewport > 1024px, **Then** the app shows Sidebar + Content + Details Panel (3 cols).

## Requirements

### Functional Requirements

- **FR-001**: System MUST provide a global **TopNav** displaying the current context and a linear progress bar.
- **FR-002**: System MUST monitor viewport size and switch between **BottomTabs** (Mobile) and **Sidebar** (Tablet/Desktop) dynamically.
- **FR-003**: Vocabulary module MUST support **virtual scrolling** for lists exceeding 50 items (Performance Constitution).
- **FR-004**: System MUST store all progress (streak, quiz results) in **LocalStorage** (Offline Constitution).
- **FR-005**: Quiz Timer MUST count down or up (tracking time per question) and stop on completion.
- **FR-006**: App MUST use **Chakra UI** theming with the defined "Warm Blue-Green" palette.
- **FR-007**: Touch targets MUST be at least 44px for all interactive elements (Constitution).

### Key Entities

- **VocabularyCard**: `{ id, word, meaning, sentence, audioUrl (optional), difficultyLevel }`
- **UserProgress**: `{ streakOfDay, dailyXP, learnedWordsCount, badges: [] }`
- **QuizSession**: `{ id, timestamp, score, durationSeconds, answers: [{ questionId, isCorrect }] }`

## Success Criteria

### Measurable Outcomes

- **SC-001**: App renders interactive UI in **under 1.5 seconds** on refresh (perceived load time).
- **SC-002**: Vocabulary list scrolls at **60fps** on mobile devices with 1000+ items loaded.
- **SC-003**: Quiz provides feedback (visual change) in **< 100ms** after user interaction.
- **SC-004**: Users can successfully complete one learning loop (Learn -> Quiz -> Check Progress) entirely **offline**.
