import React, { useState, useEffect, useCallback } from 'react';
import MovieCard from './MovieCard';
import { getMultipleCollections } from '../services/tmdbAPI';
import './MovieList.css';

const MovieList = () => {
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedCollection, setExpandedCollection] = useState(null);

  const loadCollections = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getMultipleCollections();
      setCollections(data);
      setError(null);
    } catch (err) {
      setError('Failed to load movie collections. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCollections();
  }, [loadCollections]);

  const toggleCollection = (collectionId) => {
    setExpandedCollection(expandedCollection === collectionId ? null : collectionId);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading movie collections...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={loadCollections} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="movie-list-container">
      <h1 className="page-title">🎬 Movie Collections</h1>
      <p className="page-subtitle">Browse popular movie collections from TMDB</p>
      
      {collections.map((collection) => (
        <div key={collection.id} className="collection-container">
          <div 
            className="collection-header"
            onClick={() => toggleCollection(collection.id)}
          >
            <h2 className="collection-title">
              {collection.name}
              <span className="toggle-icon">
                {expandedCollection === collection.id ? '▲' : '▼'}
              </span>
            </h2>
            <p className="collection-movie-count">
              {collection.parts ? collection.parts.length : 0} movies
            </p>
          </div>
          
          {expandedCollection === collection.id && collection.parts && (
            <div className="movies-grid">
              {collection.parts.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MovieList;