import logoSrc from '../../assets/logo.png'
import classes from './style.module.css'

export const Logo = (props) => {
    const { isBig } = props

    return (
        <img
            src={logoSrc}
            className={[classes.logo, isBig ? classes.big : ''].join(' ')}
        />
    )
}
