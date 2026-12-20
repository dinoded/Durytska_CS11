import { Link } from 'react-router-dom'
import { imgUrl } from '../../services/tmdb.service'
import classes from './style.module.css'

export const SmallCard = (props) => {
    const { movie } = props

    return (
        <Link to={`/movie/${movie.id}`} className={classes.card}>
            <div className={classes.imgBox}>
                {
                    movie.poster_path && <img src={imgUrl + movie.poster_path} className={classes.img} />
                }
                <span className={classes.rating}>
                    <i className="fa-regular fa-star"></i>
                    {movie.vote_average ? Math.floor(movie.vote_average * 10) / 10 : 'NR'}
                </span>
            </div>
            <div className={classes.info}>
                <h3 className={classes.title}>{movie.title}</h3>
                <p className={classes.year}>{movie.release_date ? movie.release_date.slice(0, 4) : '-'}</p>
            </div>
        </Link>
    )
}
