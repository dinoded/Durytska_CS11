import { Link } from 'react-router-dom'
import { imgUrl } from '../../services/tmdb.service'
import classes from './style.module.css'

export const MovieCard = (props) => {
    const { movie, genres } = props

    const movieGenres = genres.filter(el => movie.genre_ids.includes(el.id)).slice(0, 3)
    const text = movie.overview.length > 90 ? movie.overview.slice(0, 90) + '...' : movie.overview

    return (
        <Link to={`/movie/${movie.id}`} className={classes.card}>
            <div className={classes.imgBox}>
                {
                    movie.poster_path
                        ? <img src={imgUrl + movie.poster_path} className={classes.img} />
                        : <div className={classes.noImg}>No image</div>
                }
                <span className={classes.rating}>
                    <i className="fa-regular fa-star"></i>
                    {movie.vote_average ? Math.floor(movie.vote_average * 10) / 10 : 'NR'}
                </span>
            </div>

            <div className={classes.info}>
                <h3 className={classes.title}>{movie.title}</h3>
                <p className={classes.meta}>
                    <i className="fa-regular fa-calendar"></i>
                    {movie.release_date ? movie.release_date.slice(0, 4) : '-'} • {movie.vote_count} votes
                </p>
                <p className={classes.text}>{text}</p>
                <div className={classes.genres}>
                    {
                        movieGenres.map(el => <span className={classes.genre}>{el.name}</span>)
                    }
                </div>
            </div>
        </Link>
    )
}
