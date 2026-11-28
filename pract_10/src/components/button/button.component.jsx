import classes from './style.module.css'

export const Button = (props) => {
    const { text, isSmall } = props

    return (
        <a
            href=""
            className={[classes.btn, isSmall ? classes.small : ''].join(' ')}
        >{text}</a>
    )
}
