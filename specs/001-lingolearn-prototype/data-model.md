# Data Model: LingoLearn Prototype

## Entities

### VocabularyCard

Core learning unit.

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier (UUID) |
| `word` | `string` | The target word (e.g., "Apple") |
| `meaning` | `string` | Translation/Definition |
| `sentence` | `string` | Example sentence |
| `phonetic` | `string` | IPA phonetic symbol |
| `category` | `string` | Topic category (e.g., "Food") |
| `difficulty` | `enum` | Easy, Medium, Hard |

### UserProgress

Tracks user engagement and mastery.

| Field | Type | Description |
|-------|------|-------------|
| `streak` | `number` | Current consecutive days |
| `totalLearned` | `number` | Total unique words mastered |
| `dailyGoal` | `number` | Daily words target |
| `dailyStats` | `Record<string, DailyStat>` | Keyed by ISO date (YYYY-MM-DD) |
| `lastLogin` | `string` | ISO Date string |

### DailyStat

Daily performance metrics.

| Field | Type | Description |
|-------|------|-------------|
| `date` | `string` | ISO Date (YYYY-MM-DD) |
| `xp` | `number` | Experience points earned today |
| `wordsLearned`| `number`| Number of words learned today |
| `timeSpent` | `number` | Seconds spent learning today |

### QuizSession

A single practice session result.

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `timestamp` | `number` | Unix timestamp |
| `score` | `number` | 0-100 score |
| `correctCount` | `number` | Number of correct answers |
| `totalQuestions` | `number` | Total questions attempted |

## State Store (Zustand)

### VocabStore
- `vocabList`: `VocabularyCard[]`
- `actions`: `setVocab`, `markLearned(id)`

### ProgressStore
- `progress`: `UserProgress`
- `actions`: `incrementStreak`, `addXP`, `saveQuizResult`
