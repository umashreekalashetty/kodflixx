const API_KEY = '12d34b22cb63b20d79a9286129eb9e20';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const IMAGE_SIZES = {
  backdrop: {
    small: 'w300',
    medium: 'w780',
    large: 'w1280',
    original: 'original'
  },
  poster: {
    small: 'w154',
    medium: 'w342',
    large: 'w500',
    original: 'original'
  }
};

const fetchFromTMDB = async (endpoint, params = {}) => {
  const queryParams = new URLSearchParams({
    api_key: API_KEY,
    language: 'en-US',
    ...params
  });
  
  const response = await fetch(`${BASE_URL}${endpoint}?${queryParams}`);
  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status}`);
  }
  return response.json();
};

export const getImageUrl = (path, size = 'w500') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const getTrendingMovies = async () => {
  const data = await fetchFromTMDB('/trending/movie/week');
  return data.results;
};

export const getPopularMovies = async () => {
  const data = await fetchFromTMDB('/movie/popular');
  return data.results;
};

export const getTopRatedMovies = async () => {
  const data = await fetchFromTMDB('/movie/top_rated');
  return data.results;
};

export const getNowPlayingMovies = async () => {
  const data = await fetchFromTMDB('/movie/now_playing');
  return data.results;
};

export const getUpcomingMovies = async () => {
  const data = await fetchFromTMDB('/movie/upcoming');
  return data.results;
};

export const getMovieDetails = async (movieId) => {
  return fetchFromTMDB(`/movie/${movieId}`);
};

export const getMovieVideos = async (movieId) => {
  const data = await fetchFromTMDB(`/movie/${movieId}/videos`);
  return data.results;
};

export const getMoviesByGenre = async (genreId) => {
  const data = await fetchFromTMDB('/discover/movie', { with_genres: genreId });
  return data.results;
};

export const getGenres = async () => {
  const data = await fetchFromTMDB('/genre/movie/list');
  return data.genres;
};
