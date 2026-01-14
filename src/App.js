import React from 'react';
import MovieList from './components/MovieList';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="container">
          <MovieList />
        </div>
      </header>
    </div>
  );
}

export default App;