import { configureStore, createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { Category, Movie } from '../DTO/movieDTO';
import { MovieList } from '../DTO/listDTO';
import { loadCategory } from '../service/movieService';

const library = createSlice({
  name: 'library',
  initialState: { favorites: [] as Movie[], watched: [] as Movie[], lists: [] as MovieList[] },
  reducers: {
    setFavorites: (s, a: PayloadAction<Movie[]>) => { s.favorites = a.payload; },
    setWatched: (s, a: PayloadAction<Movie[]>) => { s.watched = a.payload; },
    setLists: (s, a: PayloadAction<MovieList[]>) => { s.lists = a.payload; },
  },
});

export const loadMovies = createAsyncThunk('home/load', (category: Category) => loadCategory(category));

const home = createSlice({
  name: 'home',
  initialState: { category: 'trending' as Category, movies: [] as Movie[], loading: false, error: '' },
  reducers: {
    setCategory: (s, a: PayloadAction<Category>) => { s.category = a.payload; },
  },
  extraReducers: (b) => {
    b.addCase(loadMovies.pending, (s) => { s.loading = true; s.error = ''; })
      .addCase(loadMovies.fulfilled, (s, a) => { s.loading = false; s.movies = a.payload; })
      .addCase(loadMovies.rejected, (s, a) => { s.loading = false; s.error = a.error.message ?? 'Could not load movies.'; });
  },
});

export const { setFavorites, setWatched, setLists } = library.actions;
export const { setCategory } = home.actions;

export const store = configureStore({
  reducer: { library: library.reducer, home: home.reducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
