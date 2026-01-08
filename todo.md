# System: Limitless - Project TODO

## Phase 1: Core Setup & Dependencies
- [x] Install Appwrite SDK and react-native-appwrite
- [x] Install Zustand for state management
- [x] Install expo-linear-gradient for styling
- [x] Install and configure react-navigation (Bottom Tabs & Native Stack)
- [x] Update theme colors to match System: Limitless branding

## Phase 2: Appwrite Configuration
- [x] Create lib/appwrite.ts with Appwrite Client initialization
- [x] Set up Appwrite Account service
- [x] Set up Appwrite Databases service
- [x] Configure environment variables (APPWRITE_PROJECT_ID, APPWRITE_DATABASE_ID, APPWRITE_COLLECTION_ID)

## Phase 3: State Management (Zustand)
- [x] Create store/useGameStore.ts with Zustand
- [x] Define state shape: user, xp, level, rank, isLoading
- [x] Implement fetchPlayer() - fetch from Appwrite or create new document
- [x] Implement addXP(amount) - optimistic update + Appwrite sync
- [x] Implement checkLevelUp() - level up logic and rank progression (E -> D -> C -> B -> A -> S)
- [x] Implement logout() - clear store and auth state

## Phase 4: Authentication
- [x] Create screens/AuthStack.tsx for auth navigation
- [x] Create screens/LoginScreen.tsx with email/password form
- [x] Create screens/SignupScreen.tsx with name/email/password form
- [x] Implement createAccount() in auth service
- [x] Implement login() in auth service
- [x] Implement logout() in auth service
- [x] Trigger fetchPlayer() after successful login
- [x] Handle auth errors and display messages

## Phase 5: Navigation & Layout
- [x] Set up root navigation with AuthStack and AppStack
- [x] Create AppStack with Bottom Tab navigation
- [x] Create tab screens: Dashboard, Quests, Profile
- [x] Add tab icons to icon-symbol.tsx
- [x] Implement conditional rendering based on auth state

## Phase 6: Dashboard Screen
- [x] Create screens/DashboardScreen.tsx
- [x] Display player rank badge (E/D/C/B/A/S)
- [x] Display current level
- [x] Create circular XP progress bar component
- [x] Display XP / XP required for next level
- [x] Add "Start Quest" button
- [x] Implement useFocusEffect to refresh player data on screen focus
- [x] Add loading skeleton while fetching data

## Phase 7: Quests Screen
- [x] Create screens/QuestsScreen.tsx
- [x] Create QuestCard component
- [x] Implement hardcoded list of dummy exercises (20 Pushups, 1km Run, etc.)
- [x] Add "Complete" button to each quest card
- [x] Implement onPress handler to call addXP(100)
- [x] Show success toast after completing quest
- [x] Handle level-up modal if triggered
- [x] Add loading state while syncing to Appwrite

## Phase 8: Profile Screen
- [x] Create screens/ProfileScreen.tsx
- [x] Display user name and email
- [x] Display total level, current rank, lifetime XP
- [x] Add logout button
- [x] Implement logout functionality
- [x] Add settings section (theme toggle, notifications)

## Phase 9: UI Components & Polish
- [x] Create RankBadge component
- [x] Create XPProgressBar component
- [x] Create QuestCard component
- [x] Implement press feedback (scale + haptics)
- [x] Add loading states and skeleton loaders
- [x] Implement error handling and error messages
- [x] Add success toast notifications

## Phase 10: Branding & Styling
- [x] Generate custom app logo/icon
- [x] Update app.config.ts with app name and logo URL
- [x] Update theme.config.js with System: Limitless colors
- [x] Update tailwind.config.js with custom colors
- [x] Add "ARISE UP" branding to auth screens
- [x] Ensure dark mode is default

## Phase 11: Testing & Refinement
- [ ] Test auth flow (signup, login, logout)
- [ ] Test XP addition and level-up logic
- [ ] Test rank progression (E -> D -> C -> B -> A -> S)
- [ ] Test data persistence across app restarts
- [ ] Test error handling (network errors, invalid credentials)
- [ ] Test on iOS and Android via Expo Go
- [ ] Verify all buttons and flows work end-to-end

## Phase 12: Final Delivery
- [ ] Create checkpoint with all features complete
- [ ] Verify no console errors
- [ ] Document any known limitations
- [ ] Prepare for user testing
