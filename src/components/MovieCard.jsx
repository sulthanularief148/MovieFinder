import React from 'react'

const MovieCard = ({ movie: { title, vote_average, original_language, poster_path, release_date } }) => {



    const MOVIE_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original'
    return (
        <div className='movie-card cursor-pointer hover:scale-105 ease-linear duration-150'>
            <img className='' src={poster_path ? `${MOVIE_IMAGE_BASE_URL}/${poster_path}` : `/no-movie.png`} alt="Movie poster" />
            <p className='text-white'>{title}</p>
            <div className="content">
                <div className="rating">
                    <img src="star.svg" alt="Star Icon" />
                    <p>{vote_average ? vote_average.toFixed(1) : 'N/A'}</p>
                </div>
                <span>🔸</span>
                <p className="lang">{original_language}</p>
                <span>🔸</span>
                <p className="year">{release_date ? release_date.split("-")[0] : 'N/A'}</p>
            </div>



        </div>

    )
}

export default MovieCard