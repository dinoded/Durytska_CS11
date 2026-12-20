import classes from './style.module.css'

export const Pagination = (props) => {
    const { page, pages, changeFilter } = props

    return (
        <div className={classes.pagination}>
            <button
                className={[classes.btn, page <= 1 ? classes.off : ''].join(' ')}
                disabled={page <= 1}
                onClick={() => changeFilter('page', page - 1)}
            >
                <i className="fa-solid fa-chevron-left"></i>
                Previous
            </button>
            <div className={classes.page}>
                Page <span className={classes.num}>{page}</span> of {pages}
            </div>
            <button
                className={[classes.btn, page >= pages ? classes.off : ''].join(' ')}
                disabled={page >= pages}
                onClick={() => changeFilter('page', page + 1)}
            >
                Next
                <i className="fa-solid fa-chevron-right"></i>
            </button>
        </div>
    )
}
