import { Category, Movie, MovieDetails } from '../DTO/movieDTO';
export type { Movie, MovieDetails, Category };

const BASE = 'https://api.themoviedb.org/3';
const IMG = 'https://image.tmdb.org/t/p';
const KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY;

const PATHS: Record<Category, string> = {
  trending: '/trending/movie/week',
  top_rated: '/movie/top_rated',
  upcoming: '/movie/upcoming',
  now_playing: '/movie/now_playing',
};

async function get(path: string, params: Record<string, string> = {}): Promise<any> {
  if (!KEY) throw new Error('TMDB API key is missing. Add EXPO_PUBLIC_TMDB_API_KEY to your .env file.');

  const qs = new URLSearchParams({ api_key: KEY, language: 'en-US', ...params });
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}?${qs}`);
  } catch {
    throw new Error('No internet connection. Please check your connection and try again.');
  }
  if (!res.ok) throw new Error(`Could not load movies (${res.status}). Try again.`);
  return res.json();
}

const toMovie = (m: any): Movie => ({
  id: String(m.id),
  title: m.title ?? 'Untitled',
  poster: m.poster_path ? `${IMG}/w500${m.poster_path}` : null,
  year: m.release_date ? String(m.release_date).slice(0, 4) : '',
  rating: Math.round((m.vote_average ?? 0) * 10) / 10,
  overview: m.overview ?? '',
});

export const loadCategory = async (category: Category) =>
  ((await get(PATHS[category])).results as any[]).map(toMovie);

export const search = async (q: string) =>
  ((await get('/search/movie', { query: q, include_adult: 'false' })).results as any[]).map(toMovie);

export async function details(id: string): Promise<MovieDetails> {
  const m = await get(`/movie/${encodeURIComponent(id)}`);
  return {
    ...toMovie(m),
    backdrop: m.backdrop_path ? `${IMG}/w780${m.backdrop_path}` : null,
    tagline: m.tagline ?? '',
    runtime: m.runtime ?? 0,
    genres: (m.genres ?? []).map((g: any) => g.name),
  };
}
