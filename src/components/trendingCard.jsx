import React from 'react'

const trendingCard = ({index, movie}) => {
  const imageBaseUrl = 'https://image.tmdb.org/t/p/w500'
  return (
    <>
        <p>{index}</p>
        <img src={ movie.poster_url !== imageBaseUrl ? movie.poster_url : './no-movie.png'} alt={movie.title} />
    </>
  )
}

export default trendingCard