import classes from './style.module.css'

export const EmptyState = (props) => {
    const { resetFilters } = props

    return (
        <div className={classes.box}>
            <div className={classes.icon}>
                <i className="fa-solid fa-film"></i>
            </div>
            <h2 className={classes.title}>No matching movies found</h2>
            <p className={classes.text}>Try adjusting your keyword search, release year, genre, or minimum rating filter.</p>
            <button className={classes.btn} onClick={resetFilters}>
                <i className="fa-solid fa-rotate-left"></i>
                Clear All Filters
            </button>
        </div>
    )
}
