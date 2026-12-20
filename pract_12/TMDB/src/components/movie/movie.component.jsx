import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Layout } from '../layout/layout.component'
import { SmallCard } from '../smallCard/smallCard.component'
import { NotFound } from '../notFound/notFound.component'
import { getMovie, getCast, getVideos, getPopular, imgUrl, bigImgUrl, smallImgUrl } from '../../services/tmdb.service'
import classes from './style.module.css'

export const Movie = () => {
    const { movieId } = useParams()

    const [movie, setMovie] = useState(null)
    const [cast, setCast] = useState([])
    const [trailer, setTrailer] = useState(null)
    const [similar, setSimilar] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [isNotFound, setIsNotFound] = useState(false)

    useEffect(() => {
        setIsLoading(true)
        setIsNotFound(false)

        Promise.all([getMovie(movieId), getCast(movieId), getVideos(movieId), getPopular()])
            .then(([m, c, v, p]) => {
                setMovie(m)
                setCast(c.slice(0, 8))
                setTrailer(v.filter(el => el.site == 'YouTube' && el.type == 'Trailer')[0] || v.filter(el => el.site == 'YouTube')[0])
                setSimilar(p.filter(el => el.id != m.id).slice(0, 4))
            })
            .catch(() => setIsNotFound(true))
            .finally(() => setIsLoading(false))
    }, [movieId])

    if (isNotFound) {
        return <NotFound />
    }

    return (
        <Layout>
            <div className={classes.page}>
                <Link to="/dashboard" className={classes.back}>
                    <i className="fa-solid fa-arrow-left"></i>
                    Back to Dashboard
                </Link>

                {
                    isLoading
                        ? <div className={classes.card}>
                            <div className={classes.skeletonBanner}></div>
                            <div className={classes.skeletonBody}>
                                <div className={classes.skeletonTitle}></div>
                                <div className={classes.skeletonLine}></div>
                                <div className={classes.skeletonLine}></div>
                                <div className={classes.skeletonShort}></div>
                            </div>
                        </div>
                        : <div className={classes.card}>
                            <div className={classes.banner}>
                                {
                                    movie.backdrop_path && <img src={bigImgUrl + movie.backdrop_path} className={classes.bannerImg} />
                                }
                            </div>

                            <div className={classes.head}>
                                <div className={classes.poster}>
                                    {
                                        movie.poster_path
                                            ? <img src={imgUrl + movie.poster_path} className={classes.posterImg} />
                                            : <div className={classes.noImg}>No image</div>
                                    }
                                </div>

                                <div className={classes.headInfo}>
                                    <div className={classes.badges}>
                                        <span className={classes.rating}>
                                            <i className="fa-regular fa-star"></i>
                                            {Math.floor(movie.vote_average * 10) / 10} / 10 <span className={classes.votes}>({movie.vote_count})</span>
                                        </span>
                                        <span className={classes.status}>{movie.status}</span>
                                    </div>

                                    <h1 className={classes.title}>
                                        {movie.title} <span className={classes.year}>({movie.release_date.slice(0, 4)})</span>
                                    </h1>

                                    {
                                        movie.tagline && <p className={classes.tagline}>"{movie.tagline}"</p>
                                    }

                                    <div className={classes.meta}>
                                        <span>
                                            <i className="fa-regular fa-calendar"></i>
                                            {movie.release_date}
                                        </span>
                                        <span>
                                            <i className="fa-regular fa-clock"></i>
                                            {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                                        </span>
                                    </div>

                                    <div className={classes.genres}>
                                        {
                                            movie.genres.map(el => <span className={classes.genre}>{el.name}</span>)
                                        }
                                    </div>

                                    {
                                        trailer && <a
                                            href={`https://www.youtube.com/watch?v=${trailer.key}`}
                                            target="_blank"
                                            className={classes.watch}
                                        >
                                            <i className="fa-solid fa-play"></i>
                                            Watch Official Trailer
                                        </a>
                                    }
                                </div>
                            </div>

                            <div className={classes.section}>
                                <div className={classes.synopsis}>
                                    <h2 className={classes.subtitle}>Synopsis</h2>
                                    <p className={classes.text}>{movie.overview}</p>
                                </div>

                                <div className={classes.metrics}>
                                    <p className={classes.metricsTitle}>Box office & metrics</p>
                                    <div className={classes.metric}>
                                        <span><i className="fa-solid fa-dollar-sign"></i> Budget</span>
                                        <b>${movie.budget}</b>
                                    </div>
                                    <div className={classes.metric}>
                                        <span><i className="fa-solid fa-arrow-trend-up"></i> Revenue</span>
                                        <b>${movie.revenue}</b>
                                    </div>
                                    <div className={classes.metric}>
                                        <span>TMDB ID</span>
                                        <span className={classes.id}>#{movie.id}</span>
                                    </div>
                                </div>
                            </div>

                            <div className={classes.section}>
                                <div className={classes.full}>
                                    <h2 className={classes.subtitle}>
                                        <i className="fa-solid fa-user-group"></i>
                                        Top Billed Cast
                                    </h2>
                                    <div className={classes.cast}>
                                        {
                                            cast.map(el =>
                                                <div className={classes.actor}>
                                                    {
                                                        el.profile_path
                                                            ? <div className={classes.photo}><img src={smallImgUrl + el.profile_path} className={classes.photoImg} /></div>
                                                            : <div className={classes.noPhoto}>{el.name[0]}</div>
                                                    }
                                                    <div>
                                                        <p className={classes.name}>{el.name}</p>
                                                        <p className={classes.role}>{el.character}</p>
                                                    </div>
                                                </div>
                                            )
                                        }
                                    </div>
                                </div>
                            </div>

                            <div className={classes.section}>
                                <div className={classes.full}>
                                    <h2 className={classes.subtitle}>Similar Movies</h2>
                                    <div className={classes.similar}>
                                        {
                                            similar.map(el => <SmallCard movie={el} />)
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                }
            </div>
        </Layout>
    )
}
