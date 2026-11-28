import classes from './style.module.css'

export const Cart = () => {
    return (
        <div className={classes.cart}>
            <i className="fa-solid fa-cart-shopping"></i>
            <span className={classes.count}>0</span>
        </div>
    )
}
