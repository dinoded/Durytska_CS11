import classes from './style.module.css'

export const FooterCol = (props) => {
    const { title, lines } = props

    return (
        <div className={classes.col}>
            <h4 className={classes.title}>{title}</h4>
            {
                lines.map(el => <p className={classes.line}>{el}</p>)
            }
        </div>
    )
}
