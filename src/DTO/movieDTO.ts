export type Movie = {
  id: string;
  title: string;
  poster: string | null;
  year: string;
  rating: number;
  overview: string;
};

export type MovieDetails = Movie & {
  backdrop: string | null;
  tagline: string;
  runtime: number;
  genres: string[];
};

export type Category = 'trending' | 'top_rated' | 'upcoming' | 'now_playing';
