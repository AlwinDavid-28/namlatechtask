import React from 'react';
import { getImageUrl } from '../services/tmdbAPI';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img 
          src={getImageUrl(movie.poster_path)} 
          alt={movie.title}
          loading="lazy"
        />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta">
          <span className="release-date">
            {movie.release_date ? movie.release_date.substring(0, 4) : 'N/A'}
          </span>
          <span className="rating">
            ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
          </span>
        </div>
        <p className="movie-overview">
          {movie.overview 
            ? (movie.overview.length > 150 
                ? `${movie.overview.substring(0, 150)}...` 
                : movie.overview)
            : 'No description available'}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;