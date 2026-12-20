import logoSrc from '../../assets/logo.jpg'
import classes from './style.module.css'

export const Logo = (props) => {
    const { isBig } = props

    return (
        <div className={[classes.logo, isBig ? classes.big : ''].join(' ')}>
            <img src={logoSrc} className={classes.img} />
            <span className={classes.text}>TMDB Overview</span>
        </div>
    )
}
