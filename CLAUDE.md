# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Food App is a React Native mobile application built with Expo. It is currently in the early scaffold/template phase with foundational infrastructure in place: authentication, API integration, state management, theming, and user profile management. The app is ready for feature development on top of this established foundation.

## Tech Stack

- **Framework**: Expo v54 (React Native) with the new architecture enabled
- **Routing**: Expo Router v6 (file-based routing with typed routes)
- **State Management**: Zustand v5 for local state
- **Data Fetching**: TanStack React Query v5
- **Backend**: Supabase (auth + database)
- **HTTP Client**: Axios with auth interceptors
- **Storage**: React Native MMKV for local persistence, Expo Secure Store for credentials
- **Forms**: React Hook Form
- **Animations**: React Native Reanimated v4
- **UI**: Custom themed components with light/dark mode support

## Development Commands

```bash
npm install          # Install dependencies
npm start            # Start Expo dev server
npm run ios          # Run on iOS simulator
npm run android      # Run on Android emulator
npm run web          # Run on web
npm run lint         # Lint with Expo linting
```

## Project Structure

```
app/                    # Expo Router file-based routing
  (tabs)/              # Main tab navigation
    index.tsx          # Home screen
    profile.tsx        # User profile screen
    _layout.tsx        # Tab layout with haptic feedback
  auth/                # Authentication screens
    login.tsx          # Login & signup screen
    _layout.tsx        # Auth layout
  _layout.tsx          # Root layout with providers + protected routes
  modal.tsx            # Modal screen

components/            # Reusable UI components
  auth/               # Auth components (Apple Sign-In button)
  ui/                 # Generic UI (Collapsible, IconSymbol)
  themed-text.tsx     # Theme-aware text component
  themed-view.tsx     # Theme-aware view component
  haptic-tab.tsx      # Tab button with haptic feedback
  external-link.tsx   # Link that opens in-app browser

data/                  # Data layer (repository pattern)
  http-client.ts      # Axios instance with auth interceptors
  user/               # User data
    user.dto.ts       # API DTOs (UserDto, UpdateUserDto)
    user.model.ts     # Domain model (User)
    user.repository.ts # API calls for user profile

hooks/                 # Custom React hooks
  auth/use-auth.ts    # Login, signup, logout, Apple sign-in
  user/use-user-profile.ts # User profile query + mutation
  use-color-scheme.ts # Color scheme detection
  use-theme-color.ts  # Theme-aware color resolver

stores/                # Zustand state stores
  app.store.ts        # Global app state (onboarding)

lib/                   # External service integrations
  supabase.ts         # Supabase client
  query-client.ts     # TanStack Query client (5-min stale time)
  mmkv.ts             # MMKV storage wrapper

types/                 # TypeScript type definitions
  api.ts              # ApiResponse, PaginatedResponse, ApiError

utils/                 # Utility functions
  format.ts           # formatDate, truncate

constants/             # App constants
  theme.ts            # Colors, Spacing, BorderRadius, Fonts

config.ts              # Centralized config from env vars
```

## Key Architecture Patterns

### Repository Pattern

All API calls go through repository classes in `data/`. Each repository encapsulates HTTP calls and transforms DTOs to domain models.

```
UI Components -> React Query Hooks -> Repositories -> HTTP Client -> API
```

### Data Flow

- **Server state**: TanStack React Query with repository pattern
- **Local state**: Zustand stores (e.g., `useAppStore`)
- **Query client**: 5-minute stale time, 2 retries on failure

### Authentication

- Supabase Auth handles login, signup, and Apple Sign-In
- `httpClient` interceptors auto-inject Bearer tokens from Supabase session
- Root layout (`app/_layout.tsx`) implements protected routes: redirects to `/auth/login` if no session, redirects to `/` if already authenticated
- On 401/403 API responses, user is redirected to login
- Logout clears React Query cache and MMKV storage

### Protected Routes

The `useProtectedRoute` hook in `app/_layout.tsx` watches auth state and route segments to enforce access control.

## Current Features

### Authentication
- Email/password login and signup via Supabase
- Apple Sign-In (iOS only) via `expo-apple-authentication`
- Email confirmation flow for new accounts
- Automatic session persistence and token refresh
- Protected route enforcement

### User Profile
- View profile (email, display name)
- Update display name
- React Query integration with auto-invalidation on update

### Theming
- Light and dark mode (follows system preference)
- Themed components (`ThemedText`, `ThemedView`)
- Comprehensive design tokens (colors, spacing, border radius, fonts)

### UI Components
- `ThemedText` with variants: default, title, subtitle, defaultSemiBold, link
- `ThemedView` with theme-aware backgrounds
- `Collapsible` expandable sections with animated chevron
- `IconSymbol` using SF Symbols (iOS) / Material Icons (Android/Web)
- `HapticTab` with light impact feedback on press
- `AppleSignInButton` native iOS button
- `ExternalLink` opens URLs in in-app browser

### API Integration
- Axios HTTP client with automatic Bearer token injection
- Request/response logging in development (with duration tracking)
- Auto-redirect to login on 401/403 errors
- Typed API responses (`ApiResponse<T>`, `PaginatedResponse<T>`, `ApiError`)

### Storage
- MMKV wrapper with typed get/set methods (string, boolean, number)
- Expo Secure Store for auth tokens (managed by Supabase)
- React Query cache cleared on logout

## Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
EXPO_PUBLIC_API_URL=              # Backend API URL
EXPO_PUBLIC_SUPABASE_URL=         # Supabase project URL
EXPO_PUBLIC_SUPABASE_ANON_KEY=    # Supabase anonymous key
```

## Important Configuration

- `app.json`: Expo config with plugins for router, splash screen, secure store, Apple auth
- `config.ts`: Centralized config from environment variables
- `tsconfig.json`: TypeScript config with `@/*` path alias
- New Architecture: enabled
- Typed Routes: enabled
- React Compiler: enabled

## Theme Colors

Use colors from `constants/theme.ts`:

- **Palette**: `primary` (teal), `secondary` (purple), `accent` (amber), `neutral` (gray), `success` (green), `danger` (red) - each with main, light, lighter, dark, darker variants
- **Colors**: `Colors.light` / `Colors.dark` for theme-specific values (text, background, border, card, tint, icon, tabIcon)
- **Spacing**: xs (4), sm (8), md (16), lg (24), xl (32), xxl (48)
- **BorderRadius**: xs (4), sm (8), md (12), lg (16), xl (24), full (9999)

Example: `Palette.danger.main` for error color, `Colors.light.text` for light mode text.

## Code Conventions

### Adding a New API Endpoint

1. Define DTO types in `data/{feature}/dto/` or `data/{feature}/{feature}.dto.ts`
2. Define domain model in `data/{feature}/{feature}.model.ts`
3. Add repository with API methods in `data/{feature}/{feature}.repository.ts`
4. Create React Query hook in `hooks/{feature}/`

### Adding a New Screen

1. Create file in appropriate `app/` subdirectory
2. Add screen to Stack in relevant `_layout.tsx`
3. Use typed routing: `router.push('/path')`

### Adding State

1. Create Zustand store in `stores/{feature}.store.ts`
2. Follow the `useAppStore` pattern with `create<Interface>()`

## Fonts

Platform-specific system fonts defined in `constants/theme.ts`:
- **iOS**: system-ui, ui-serif, ui-rounded, ui-monospace
- **Android**: normal, serif, monospace
- **Web**: system font stacks
