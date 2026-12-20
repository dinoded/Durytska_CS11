import classes from './style.module.css'

export const SkeletonCard = () => {
    return (
        <div className={classes.card}>
            <div className={classes.img}></div>
            <div className={classes.info}>
                <div className={classes.title}></div>
                <div className={classes.line}></div>
                <div className={classes.line}></div>
                <div className={classes.short}></div>
            </div>
        </div>
    )
}
