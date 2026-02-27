import { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import MovieRow from './components/MovieRow/MovieRow';
import Footer from './components/Footer/Footer';
import { 
  getTrendingMovies, 
  getPopularMovies, 
  getTopRatedMovies, 
  getNowPlayingMovies,
  getUpcomingMovies 
} from './services/tmdb';
import './App.css';

function App() {
  const [movies, setMovies] = useState({
    trending: [],
    popular: [],
    topRated: [],
    nowPlaying: [],
    upcoming: []
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllMovies = async () => {
      try {
        setIsLoading(true);
        const [trending, popular, topRated, nowPlaying, upcoming] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
          getNowPlayingMovies(),
          getUpcomingMovies()
        ]);

        setMovies({
          trending,
          popular,
          topRated,
          nowPlaying,
          upcoming
        });
      } catch (err) {
        console.error('Error fetching movies:', err);
        setError('Failed to load movies. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchAllMovies();
  }, []);

  if (error) {
    return (
      <div className="app">
        <Navbar />
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <div className="app__content">
        {isLoading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading movies...</p>
          </div>
        ) : (
          <>
            <MovieRow title="Trending Now" movies={movies.trending} />
            <MovieRow title="Popular on Kodflix" movies={movies.popular} />
            <MovieRow title="Top Rated" movies={movies.topRated} />
            <MovieRow title="Now Playing" movies={movies.nowPlaying} />
            <MovieRow title="Coming Soon" movies={movies.upcoming} />
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default App
