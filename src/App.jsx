import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';

// Import pages
import Header from './components/Header';
import Home from './pages/Home';
// TODO: Import other pages

import './App.css';
import MovieSearchBar from './components/MovieSearchBar';
import MovieCard from './components/MovieCard';
import MoviePage from './components/MoviePage';

function App() {
  return (
    <Provider store = {store}>
      <MoviePage></MoviePage>
    </Provider>
  )
  // return (
  //   <Provider store={store}>
  //     <BrowserRouter>
  //       <div className="app">
  //         <Header />
  //         <Routes>
  //           <Route path="/" element={<Home />} />
  //           {/* TODO: Add other routes */}
  //           {/* <Route path="/search" element={<SearchResults />} /> */}
  //           {/* <Route path="/movie/:imdbID" element={<MovieDetails />} /> */}
  //           {/* <Route path="/watchlist" element={<Watchlist />} /> */}
  //           {/* <Route path="/favorites" element={<Favorites />} /> */}
  //           {/* <Route path="*" element={<NotFound />} /> */}
  //         </Routes>
  //       </div>
  //     </BrowserRouter>
  //   </Provider>
  // );
}

export default App;