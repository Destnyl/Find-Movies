import { useEffect, useState } from 'react'
import { useDebounce } from 'react-use'
import './App.css'
import Search from './components/search'
import Spinner from './components/spinner'
import MovieCard from './components/movieCard'
import TrendingCard from './components/trendingCard'
import { getTrendingMovies, updateSearchCount } from './appwrite'

const API_BASE_URL='https://api.themoviedb.org/3'
const API_KEY= import.meta.env.VITE_TMDB_API_KEY

const API_OPTION = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

function App() {
  const [count, setCount] = useState(0)
  const [searchTerm, setSearchTerm ] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [movieList, setMovieList] = useState([])
  const [isLoading, setIsLoading ] = useState(false)
  const [debounceSearchTerm, setDebounceSearchTerm ] = useState('')
  const [ trendingMovies, setTrendingMovies ] = useState([])

  useDebounce(() => setDebounceSearchTerm(searchTerm),500,[searchTerm])

  const fetchMovies = async (query= '') => {
    setIsLoading(true)
    setErrorMessage('')
    try {

      const endpoint = query 
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        :`${API_BASE_URL}/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc`

      const response = await fetch(endpoint, API_OPTION)


      if(!response.ok) {
        throw new Error('failed to fetch movies')
      }

      const data = await response.json()

      if(data.response === 'False') {
        setErrorMessage(data.Error || 'Failed to fetch movies')
        setMovieList([])
        return;
      }

      setMovieList(data.results || [])

      if(query && data.results.length > 0) {
        await updateSearchCount(query, data.results[0])
      }

      
    } catch (error) {
      setErrorMessage('Error fetching movies . Please try again later.')
      
    } finally {
      setIsLoading(false)
    }
  }

  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies()
      
      setTrendingMovies(movies)
    } catch (error) {
      console.log(`Error fetching trending movies: ${error}`)
    }
  }

  useEffect(() => {
    fetchMovies(debounceSearchTerm)
  }, [debounceSearchTerm])

  useEffect(() => {
    loadTrendingMovies()
  }, [])

  return (
    <main>
      <div className='pattern'></div>

      <div className='wrapper'>
        <header>
          <img src="./hero.png" alt="hero-banner" />
          <h1>Find <span className='text-gradient'>Movies</span> you'll enjoy without hassle </h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        {
          trendingMovies.length > 0 && (
             <section className='trending'>
              <h2>Trending Movies</h2>

              <ul>
                {
                  trendingMovies.map((movie, index) => (
                    <li key={movie.$id}>
                      <TrendingCard index={index + 1} movie={movie}/>
                    </li>
                  ))
                }
              </ul>
             </section>
          )
        }
        
        <section className='all-movies'>
          <h2>All Movies</h2>

          {
            isLoading ? (
              <Spinner />
            ) : errorMessage ? (
              <p className='text-red-500'>{errorMessage}</p>
            ) : (
              <ul>
                {movieList.map((movie) => (
                  <MovieCard  key={movie.id} movie={movie}/>
                ))}
              </ul>
            )
          }
        </section>

      </div>
    </main>
  )
}

export default App
