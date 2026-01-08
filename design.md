# System: Limitless - Mobile App Design

## Overview
A gamified fitness app that transforms workouts into an RPG-like progression system. Users earn XP from completing exercises, level up, and climb through ranks (E → D → C → B → A → S). The app uses a dark, energetic theme with fire/rise imagery to motivate users.

## Screen List

1. **Auth Stack**
   - Login Screen
   - Signup Screen

2. **Main App (Tab Navigation)**
   - Dashboard (Home) - Primary screen showing player stats
   - Quests (Workouts) - List of available exercises
   - Profile - User account and settings
   - Leaderboard (future) - Rank comparison

## Primary Content and Functionality

### 1. Login Screen
- **Content**: Email input, password input, login button
- **Functionality**: 
  - Authenticate user with Appwrite
  - On success, fetch player data and navigate to Dashboard
  - Show error messages for invalid credentials
- **Layout**: Centered form with "ARISE UP" branding at top, dark background

### 2. Signup Screen
- **Content**: Name input, email input, password input, confirm password, signup button
- **Functionality**:
  - Create new user account with Appwrite
  - Automatically create player document with default stats (Level 1, E-Rank, 0 XP)
  - On success, log in user and navigate to Dashboard
- **Layout**: Scrollable form, similar to Login screen

### 3. Dashboard Screen
- **Content**:
  - Player name and rank badge (E/D/C/B/A/S)
  - Large circular XP progress bar showing progress to next level
  - Current level display
  - Current XP / XP required for next level
  - Quick action button to start first quest
  - Recent activity or motivational message
- **Functionality**:
  - Display real-time player stats from Zustand store
  - Refresh player data on screen focus
  - Navigate to Quests screen when user taps "Start Quest"
- **Layout**: Portrait orientation, single column, progress bar centered, stats below

### 4. Quests Screen
- **Content**:
  - List of available workouts (exercises)
  - Each quest card shows: exercise name, XP reward, difficulty (visual indicator)
  - "Complete" button on each card
- **Functionality**:
  - Display hardcoded list of dummy exercises (20 Pushups, 1km Run, etc.)
  - On "Complete" tap, call addXP() in store
  - Show success feedback (toast or modal)
  - Trigger level-up logic if XP threshold reached
  - Optimistically update UI before server sync
- **Layout**: FlatList of cards, each card is tappable, full width with padding

### 5. Profile Screen
- **Content**:
  - User name and email
  - Total level, current rank, lifetime XP
  - Logout button
  - Settings (theme toggle, notifications, etc.)
- **Functionality**:
  - Display user info from Appwrite Account
  - Logout and return to Auth stack
- **Layout**: Scrollable, centered content

## Key User Flows

### Flow 1: User Registration & First Login
1. User taps "Sign Up" on Login screen
2. User enters name, email, password
3. App creates Appwrite Account + Player document (Level 1, E-Rank, 0 XP)
4. User is logged in and navigated to Dashboard
5. Dashboard shows initial stats

### Flow 2: Complete a Workout
1. User on Dashboard taps "Start Quest"
2. Navigate to Quests screen
3. User taps "Complete" on any quest card
4. App calls addXP(100) → updates local state → syncs to Appwrite
5. XP bar animates to new value
6. If XP > (Level * 1000), trigger level-up:
   - Increment Level
   - Update Rank (E → D → C → B → A → S)
   - Show celebration modal
7. User returns to Dashboard to see updated stats

### Flow 3: Check Progress
1. User on Dashboard sees current level, rank, XP progress
2. User can tap rank badge to see rank progression chart
3. User can tap profile icon to view full stats and settings

## Color Choices

| Element | Color | Hex | Purpose |
|---------|-------|-----|---------|
| Background | Deep Navy | #0f172a | Main screen background, dark and immersive |
| Surface | Dark Slate | #1e293b | Card backgrounds, elevated surfaces |
| Primary (Fire) | Red-Orange | #ef4444 | Buttons, rank badges, XP bar fill |
| Accent (Gold) | Amber | #eab308 | XP rewards, success states, highlights |
| Text Primary | Off-white | #f1f5f9 | Main text, headings |
| Text Secondary | Slate | #94a3b8 | Muted text, descriptions |
| Border | Slate | #334155 | Card borders, dividers |
| Success | Green | #22c55e | Completion feedback |
| Rank E | Gray | #6b7280 | Lowest rank color |
| Rank D | Blue | #3b82f6 | D-rank color |
| Rank C | Purple | #a855f7 | C-rank color |
| Rank B | Orange | #f97316 | B-rank color |
| Rank A | Red | #dc2626 | A-rank color |
| Rank S | Gold | #fbbf24 | Highest rank color |

## Typography

- **Headings**: Bold, 24-28px, text-foreground
- **Subheadings**: Semibold, 18-20px, text-foreground
- **Body**: Regular, 14-16px, text-muted
- **Buttons**: Semibold, 16px, text-background on primary

## Interactions & Feedback

- **Button Press**: Scale 0.97 + light haptic feedback
- **XP Bar Animation**: Smooth transition over 300ms
- **Level Up**: Celebration modal with confetti animation (optional)
- **Loading States**: Skeleton loaders on Dashboard while fetching player data
- **Error States**: Toast notifications for failed actions

## Navigation Structure

```
AuthStack
├── Login
└── Signup

AppStack (Tab Navigation)
├── Dashboard (Home)
├── Quests
├── Profile
└── Leaderboard (future)
```

## Technical Notes

- Use Zustand for global player state (user, xp, level, rank, isLoading)
- Appwrite Database for persistent player data
- Appwrite Account for user authentication
- Optimistic updates for XP additions (update local state immediately, sync to server)
- Real-time sync on screen focus using `useFocusEffect`
- Dark mode as default (no light mode toggle initially)
