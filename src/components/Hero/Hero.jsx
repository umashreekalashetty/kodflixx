import { useState, useEffect } from 'react';
import { getTrendingMovies, getImageUrl } from '../../services/tmdb';
import './Hero.css';

const Hero = () => {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedMovie = async () => {
      try {
        const movies = await getTrendingMovies();
        // Pick a random movie from the top 5 trending
        const randomIndex = Math.floor(Math.random() * Math.min(5, movies.length));
        setMovie(movies[randomIndex]);
      } catch (error) {
        console.error('Error fetching featured movie:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeaturedMovie();
  }, []);

  const truncateText = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  if (isLoading || !movie) {
    return <div className="hero hero--loading"></div>;
  }

  return (
    <div 
      className="hero"
      style={{
        backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})`
      }}
    >
      <div className="hero__gradient"></div>
      <div className="hero__content">
        <h1 className="hero__title">{movie.title}</h1>
        <div className="hero__meta">
          <span className="hero__rating">{movie.vote_average.toFixed(1)} Rating</span>
          <span className="hero__year">{new Date(movie.release_date).getFullYear()}</span>
        </div>
        <p className="hero__description">{truncateText(movie.overview, 150)}</p>
        <div className="hero__buttons">
          <button className="hero__button hero__button--play">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 5V19L19 12L8 5Z"/>
            </svg>
            Play
          </button>
          <button className="hero__button hero__button--info">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 7H13V9H11V7ZM11 11H13V17H11V11ZM12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"/>
            </svg>
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
