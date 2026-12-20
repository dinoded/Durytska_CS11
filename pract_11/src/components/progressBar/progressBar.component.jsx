import classes from './style.module.css'

export const ProgressBar = (props) => {
    const { percent } = props

    return (
        <div className={classes.bar}>
            <div className={classes.fill} style={{ width: `${percent}%` }}></div>
        </div>
    )
}
