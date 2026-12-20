import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Layout } from '../layout/layout.component'
import { Filters } from '../filters/filters.component'
import { MovieCard } from '../movieCard/movieCard.component'
import { SkeletonCard } from '../skeletonCard/skeletonCard.component'
import { EmptyState } from '../emptyState/emptyState.component'
import { Pagination } from '../pagination/pagination.component'
import { getGenres, getMovies } from '../../services/tmdb.service'
import classes from './style.module.css'

const skeletons = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

export const Dashboard = () => {
    const location = useLocation()
    const navigate = useNavigate()

    const params = new URLSearchParams(location.search)
    const query = params.get('query') || ''
    const genre = params.get('genre') || ''
    const year = params.get('year') || ''
    const rating = params.get('rating') || ''
    const sort = params.get('sort') || 'popularity.desc'
    const page = Math.floor(params.get('page')) || 1

    const [genres, setGenres] = useState([])
    const [movies, setMovies] = useState([])
    const [total, setTotal] = useState(0)
    const [pages, setPages] = useState(0)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        getGenres()
            .then(data => setGenres(data))
            .catch(err => setError(err.message))
    }, [])

    useEffect(() => {
        setIsLoading(true)
        setError(null)

        getMovies(query, genre, year, rating, sort, page)
            .then(data => {
                setMovies(data.results)
                setTotal(data.total_results)
                setPages(Math.min(data.total_pages, 500))
            })
            .catch(err => setError(err.message))
            .finally(() => setIsLoading(false))
    }, [location.search])

    const changeFilter = (name, value) => {
        const newParams = new URLSearchParams(location.search)

        if (value) {
            newParams.set(name, value)
        } else {
            newParams.delete(name)
        }

        if (name != 'page') {
            newParams.delete('page')
        }

        navigate(`/dashboard?${newParams}`)
    }

    const resetFilters = () => {
        navigate('/dashboard')
    }

    return (
        <Layout>
            <div className={classes.top}>
                <div>
                    <h1 className={classes.title}>Movie Discovery Dashboard</h1>
                    <p className={classes.sub}>Explore, search, and filter titles powered by real-time TMDB catalog attributes.</p>
                </div>
                <div className={classes.count}>{total} titles found • Page {page} of {pages}</div>
            </div>

            <Filters
                query={query}
                genre={genre}
                year={year}
                rating={rating}
                sort={sort}
                genres={genres}
                changeFilter={changeFilter}
                resetFilters={resetFilters}
            />

            {
                error && <div className={classes.error}>Error: {error}</div>
            }

            {
                isLoading
                    ? <div className={classes.list}>
                        {skeletons.map(el => <SkeletonCard />)}
                    </div>
                    : movies.length == 0
                        ? <EmptyState resetFilters={resetFilters} />
                        : <>
                            <div className={classes.list}>
                                {
                                    movies.map(el =>
                                        <MovieCard movie={el} genres={genres} />
                                    )
                                }
                            </div>
                            <Pagination page={page} pages={pages} changeFilter={changeFilter} />
                        </>
            }
        </Layout>
    )
}
