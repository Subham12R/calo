# Calo
<img width="1200" height="675" alt="709shots_so" src="https://github.com/user-attachments/assets/61fc6ee9-d368-478d-b058-5eb8648f774e" />
<img width="1200" height="675" alt="main" src="https://github.com/user-attachments/assets/c5be14cd-b995-4fa3-ac88-5267a9151e83" />

> Write naturally. Track effortlessly.

Calo is an AI-powered calorie and nutrition journal built with Expo and React Native.

Instead of manually searching foods, scanning barcodes, or logging macros, simply write what you ate.

```
For lunch I had a KFC Chicken Burger and fries.
```

AI instantly understands the meal and returns structured nutrition.

```
Lunch • 545 kcal

Protein 23g
Carbs 60g
Fat 20g
```

No complicated tracking.

No endless forms.

Just write.

---

# Philosophy

Logging food should feel as natural as writing a note.

Calo combines the simplicity of a notes app with the intelligence of AI to make nutrition tracking effortless.

The user writes.

AI understands.

---

# Features

- Natural language food logging
- AI calorie estimation
- AI macro estimation
- Expandable nutrition breakdown
- Daily calorie tracking
- Calendar history
- Beautiful timeline interface
- Native iOS & Android experience
- Offline-first storage
- Cross-platform

---

# Tech Stack

## Mobile

- Expo SDK 57
- React Native
- TypeScript
- Expo Router
- NativeWind
- React Native Reanimated
- React Native MMKV

## State & Data

- TanStack React Query
- Axios
- Zod
- React Hook Form

## AI

- OpenAI Compatible APIs
- Anthropic
- Custom AI Providers

---

# Design Inspiration

Calo is inspired by

- Apple Notes
- Apple Health
- Arc Browser
- Linear
- Craft
- Notion Mobile

The design principles are

- Minimal
- Calm
- Content-first
- Premium
- Native feeling
- Whitespace over decoration

---

# Folder Structure

```
src
├── app
├── assets
├── components
│   ├── common
│   ├── dock
│   ├── note
│   └── ui
├── constants
├── features
│   ├── notes
│   ├── nutrition
│   ├── calendar
│   └── profile
├── hooks
├── lib
├── providers
├── services
└── types
```

---

# How It Works

```
User writes

↓

"For lunch I had a KFC Chicken Burger."

↓

AI processes the note

↓

{
  meal: "Lunch",
  calories: 545,
  protein: 23,
  carbs: 60,
  fat: 20
}

↓

Timeline updates

↓

Remaining calories animate
```

---

# Screens

### Home

A timeline of food notes with AI-generated nutrition summaries.

### Calendar

View your daily nutrition history and trends.

### Profile

Manage goals, preferences, and personal settings.

---

# Roadmap

## Phase 1

- Timeline
- Floating input
- Bottom dock
- AI nutrition summaries
- Expandable nutrition cards

## Phase 2

- AI meal parsing
- Meal editing
- Daily calorie goals
- Calendar analytics

## Phase 3

- Photo recognition
- Voice logging
- Apple Health integration
- Widgets
- AI nutrition insights

---

# Development

Install dependencies

```bash
npm install
```

Start Metro

```bash
npx expo start
```

Run iOS

```bash
npx expo run:ios
```

Run Android

```bash
npx expo run:android
```

---

# Architecture

```
UI

↓

Hooks

↓

Services

↓

API

↓

AI

↓

Structured Nutrition
```

The UI never communicates directly with the AI.

AI only returns structured nutrition data that the app renders.

---

# Vision

Calo isn't another calorie tracker.

It's the fastest and most natural way to remember what you ate.

Write naturally.

AI handles the rest.

---

## Status

🚧 Currently in active development.

---

## License

MIT
