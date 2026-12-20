import { useState, useEffect } from 'react'
import { useDebounce } from '../../hooks/useDebounce'
import classes from './style.module.css'

const ratings = [
    { value: '', text: 'All Ratings' },
    { value: '6', text: '6.0+ Good' },
    { value: '7', text: '7.0+ Great' },
    { value: '7.5', text: '7.5+ Acclaimed' },
    { value: '8', text: '8.0+ Masterpiece' },
]

const sorts = [
    { value: 'popularity.desc', text: 'Most Popular' },
    { value: 'vote_average.desc', text: 'Highest Rated' },
    { value: 'primary_release_date.desc', text: 'Newest Releases' },
]

const years = []
for (let i = 2026; i >= 1950; i--) {
    years.push(i)
}

export const Filters = (props) => {
    const { query, genre, year, rating, sort, genres, changeFilter, resetFilters } = props

    const [text, setText] = useState(query)
    const debouncedText = useDebounce(text)

    useEffect(() => {
        setText(query)
    }, [query])

    useEffect(() => {
        if (debouncedText != query) {
            changeFilter('query', debouncedText)
        }
    }, [debouncedText])

    const genreName = genres.filter(el => el.id == genre)[0]?.name
    const isActive = query || genre || year || rating

    return (
        <div className={classes.box}>
            <div className={classes.row}>
                <div className={classes.search}>
                    <span className={classes.label}>Keyword search</span>
                    <div className={classes.inputBox}>
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input
                            type="text"
                            className={classes.input}
                            placeholder="Search keyword (e.g., space, alien, love)..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                        {
                            text && <i className={['fa-solid fa-xmark', classes.clear].join(' ')} onClick={() => setText('')}></i>
                        }
                    </div>
                </div>

                <div className={classes.field}>
                    <span className={classes.label}>Genre</span>
                    <select className={classes.select} value={genre} onChange={(e) => changeFilter('genre', e.target.value)}>
                        <option value="">All Genres</option>
                        {
                            genres.map(el => <option value={el.id}>{el.name}</option>)
                        }
                    </select>
                </div>

                <div className={classes.field}>
                    <span className={classes.label}>Release year</span>
                    <select className={classes.select} value={year} onChange={(e) => changeFilter('year', e.target.value)}>
                        <option value="">Any Year</option>
                        {
                            years.map(el => <option value={el}>{el}</option>)
                        }
                    </select>
                </div>

                <div className={classes.field}>
                    <span className={classes.label}>Min rating</span>
                    <select className={classes.select} value={rating} onChange={(e) => changeFilter('rating', e.target.value)}>
                        {
                            ratings.map(el => <option value={el.value}>{el.text}</option>)
                        }
                    </select>
                </div>

                <div className={classes.field}>
                    <span className={classes.label}>Sort by</span>
                    <select className={classes.select} value={sort} onChange={(e) => changeFilter('sort', e.target.value)}>
                        {
                            sorts.map(el => <option value={el.value}>{el.text}</option>)
                        }
                    </select>
                </div>
            </div>

            {
                isActive && <div className={classes.active}>
                    <i className="fa-solid fa-sliders"></i>
                    <span className={classes.activeTitle}>Active Filters:</span>
                    <div className={classes.chips}>
                        {query && <span className={classes.chip}>Keyword: "{query}"</span>}
                        {genre && <span className={classes.chip}>Genre: {genreName}</span>}
                        {year && <span className={classes.chip}>Year: {year}</span>}
                        {rating && <span className={[classes.chip, classes.yellow].join(' ')}>Rating ≥ {rating}</span>}
                    </div>
                    <button className={classes.reset} onClick={resetFilters}>
                        <i className="fa-solid fa-rotate-left"></i>
                        Reset Filters
                    </button>
                </div>
            }
        </div>
    )
}
