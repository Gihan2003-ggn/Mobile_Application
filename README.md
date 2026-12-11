# Cinely

**Cinely** is a cross-platform movie discovery and watchlist app built with React Native, Expo and TypeScript. Browse trending movies, search any title, and keep your own favorites, watched history and custom lists.

## Features

- **User Authentication** – Register, log in and log out with Firebase Authentication.
- **Movie Discovery** – Trending, Now playing, Top rated and Upcoming movies from TMDB.
- **Movie Search** – Debounced search by title.
- **Movie Details** – Backdrop, tagline, runtime, genres, rating and overview.
- **Favorites** – Tap the heart to save a movie.
- **Watched** – Mark movies as watched.
- **Custom Lists** – Create, rename and delete lists; add / remove movies.
- **Cloud Sync** – Everything is stored in Cloud Firestore and updates in real time.
- **Error Handling** – Friendly messages for no internet, missing API key and failed saves.

## Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile development |
| Expo SDK 58 | Development and build environment |
| TypeScript | Type-safe development |
| Expo Router | File-based navigation |
| Redux Toolkit | State management (library + home feed) |
| Firebase Authentication | User login |
| Cloud Firestore | Cloud database |
| AsyncStorage | Keeps the user logged in on mobile |
| TMDB API | Movie data and posters |

## Project Structure

```text
cinely/
├── src/
│   ├── app/                      # Routes (Expo Router)
│   │   ├── index.tsx             # Login
│   │   ├── register.tsx
│   │   └── customers/
│   │       ├── (tabs)/           # Home, Search, Library, Profile
│   │       ├── movie/[id].tsx    # Movie details
│   │       └── list/[id].tsx     # Single list (rename / delete / remove movies)
│   ├── components/               # ui.tsx (Button, Input, MovieRow, MovieCard...), dialog.ts
│   ├── config/                   # firebaseConfig.ts
│   ├── constants/                # theme.ts
│   ├── context/                  # AuthContext, Redux store
│   ├── DTO/                      # Movie, MovieList, User types
│   ├── hooks/                    # useLibrarySync (Firestore -> Redux)
│   ├── screens/                  # login.tsx
│   └── service/                  # movieService (TMDB), listService, favouriteService, userService
├── assets/
├── firestore.rules
├── app.json
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Get a TMDB API key (free)

1. Create an account at https://www.themoviedb.org/
2. Go to **Settings > API** and request an API key.
3. Copy the **API Key (v3 auth)** value.

### 3. Set up Firebase

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Add a **Web app** and copy its config values.
3. **Authentication > Sign-in method**: enable **Email/Password**.
4. **Firestore Database**: create a database, then paste the contents of `firestore.rules` into the **Rules** tab and publish.

### 4. Create the `.env` file

Copy `.env.example` to `.env` and fill in the values:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=...
EXPO_PUBLIC_FIREBASE_APP_ID=...
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_TMDB_API_KEY=...
```

Never commit your `.env` file. Restart `npm start` after changing it.

### 5. Run

```bash
npm start          # then scan the QR code with Expo Go, or press w for web / a for Android
npm run web        # browser
npm run android
```

## Build an Android APK

```bash
npm install -g eas-cli
eas login
eas build:configure
npm run build:apk
```

## How it works

1. `app/_layout.tsx` checks whether a user is logged in (`Stack.Protected`) and shows either the login screens or the app.
2. Home calls `loadMovies(category)` (a Redux async thunk) which uses `movieService` to fetch from TMDB.
3. `useLibrarySync` listens to the user's Firestore collections (`favorites`, `watched`, `lists`) with `onSnapshot` and pushes the data into Redux, so every screen updates instantly.
4. The movie details screen reads/writes the same collections through `favouriteService` and `listService`.

Firestore layout:

```text
users/{uid}/favorites/{movieId}   -> Movie
users/{uid}/watched/{movieId}     -> Movie
users/{uid}/lists/{listId}        -> { name, movies: Movie[] }
```

## Credits

Movie data and images are provided by [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.
