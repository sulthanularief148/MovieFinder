import React, { useState, useEffect } from 'react'
import Search from './components/Search'
import { toast } from 'react-toastify';
import Spinner from './components/Spinner';
import MovieCard from './components/MovieCard';
import { useDebounce } from 'react-use';
import { getTrendingMovies, updateSearchCount } from '../appwrite';

const App = () => {
  const [search, setSearch] = useState('')
  const [movieList, setMovieList] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [debounceSearch, setDebounceSearch] = useState('')
  const [trendingMovies, setTrendingMovies] = useState([]);
  const BASE_URL_TMDB = import.meta.env.VITE_TMDB_BASE_URL
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY

  const API_OPTION = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`
    }
  }

  useDebounce(() => { setDebounceSearch(search) }, 500, [search])


  const fetchData = async (query = '') => {
    setIsLoading(true)
    try {

      const endPoint = query ? `${BASE_URL_TMDB}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}` : `${BASE_URL_TMDB}/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`
      const response = await fetch(endPoint, API_OPTION)
      if (!response.ok) {
        toast.error("Error fetching data");
        setMovieList([]);  // If error occurs, set movieList to empty
        return;
      }
      const data = await response.json();
      if (data && data.results) {
        setMovieList(data.results);
      } else {
        setMovieList([]);
      }
      setMovieList(data.results || [])
      if (query && data.results.length > 0) {
        await updateSearchCount(query, data.results[0])
      }
    } catch (error) {
      console.log(error)
      toast.error("Error Fetching Movies Please Try again later")
      setMovieList([])
    } finally {
      setIsLoading(false)
    }


  }

  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies()

      setTrendingMovies(movies);
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
    }
  }
  useEffect(() => {


    fetchData(debounceSearch)
  }, [debounceSearch])
  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <main>
      <div className="pattern"></div>
      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero banner" />
          <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without The Hassle</h1>
          <Search search={search} setSearch={setSearch} />
        </header>
        {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>

            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className='all-movies'>
          <h2 className='mt-[20px]'>All Movies</h2>
          {isLoading ? <Spinner /> : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default App