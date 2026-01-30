// TODO: Implement movie card with poster, title, year, buttons
import React from 'react'
import MovieSearchBar from './MovieSearchBar'

function MovieCard() {
  return (
    <div className="flex border-amber-300 justify-center items-center">
        <div>
            <MovieSearchBar/>
        </div>
    </div>
  )
}

export default MovieCard