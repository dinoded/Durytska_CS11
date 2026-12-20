import { Link } from 'react-router-dom'
import classes from './style.module.css'

export const NotFound = () => {
    return (
        <div className={classes.page}>
            <div className={classes.card}>
                <div className={classes.icon}>
                    <i className="fa-solid fa-film"></i>
                </div>
                <p className={classes.error}>Error 404 • Page not found</p>
                <h1 className={classes.code}>404</h1>
                <h2 className={classes.title}>This page doesn't exist</h2>
                <p className={classes.text}>The route or movie entry you requested could not be found or the URL was mistyped.</p>
                <Link to="/dashboard" className={classes.btn}>
                    <i className="fa-solid fa-house"></i>
                    Back to Dashboard
                </Link>
            </div>
        </div>
    )
}
