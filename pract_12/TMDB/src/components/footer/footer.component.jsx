import classes from './style.module.css'

export const Footer = () => {
    return (
        <footer className={classes.footer}>
            <p>TMDB Overview • Movie Discovery Dashboard</p>
            <p>Data & imagery provided by The Movie Database (TMDB) API v3.</p>
        </footer>
    )
}
