import { useRef } from 'react';
import { getImageUrl } from '../../services/tmdb';
import './MovieRow.css';

const MovieRow = ({ title, movies }) => {
  const rowRef = useRef(null);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = direction === 'left' ? -rowRef.current.clientWidth : rowRef.current.clientWidth;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <div className="movie-row">
      <h2 className="movie-row__title">{title}</h2>
      <div className="movie-row__container">
        <button 
          className="movie-row__arrow movie-row__arrow--left"
          onClick={() => handleScroll('left')}
          aria-label="Scroll left"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </button>
        
        <div className="movie-row__slider" ref={rowRef}>
          {movies.map((movie) => (
            <div key={movie.id} className="movie-row__item">
              <img
                src={getImageUrl(movie.poster_path, 'w342')}
                alt={movie.title}
                className="movie-row__poster"
                loading="lazy"
              />
              <div className="movie-row__hover">
                <img
                  src={getImageUrl(movie.backdrop_path || movie.poster_path, 'w500')}
                  alt={movie.title}
                  className="movie-row__hover-image"
                />
                <div className="movie-row__hover-content">
                  <h3 className="movie-row__hover-title">{movie.title}</h3>
                  <div className="movie-row__hover-buttons">
                    <button className="movie-row__hover-btn movie-row__hover-btn--play">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5V19L19 12L8 5Z"/>
                      </svg>
                    </button>
                    <button className="movie-row__hover-btn">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 4v16m8-8H4"/>
                      </svg>
                    </button>
                    <button className="movie-row__hover-btn">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6"/>
                      </svg>
                    </button>
                  </div>
                  <div className="movie-row__hover-meta">
                    <span className="movie-row__hover-rating">{movie.vote_average.toFixed(1)}</span>
                    <span className="movie-row__hover-year">{new Date(movie.release_date).getFullYear()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button 
          className="movie-row__arrow movie-row__arrow--right"
          onClick={() => handleScroll('right')}
          aria-label="Scroll right"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
