import axios from 'axios';
import type { Movie } from '../types/movie';

interface SearchMoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
});

export const imageUrl = (path: string, size: 'w500' | 'original') =>
  `https://image.tmdb.org/t/p/${size}${path}`;

export async function fetchMovies(query: string): Promise<Movie[]> {
  const { data } = await tmdb.get<SearchMoviesResponse>('/search/movie', {
    params: { query, include_adult: false, language: 'en-US', page: 1 },
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    },
  });
  return data.results;
}
