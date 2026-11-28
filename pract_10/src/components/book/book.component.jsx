import { Button } from '../button/button.component'
import classes from './style.module.css'

export const Book = (props) => {
    const { title, oldPrice, price, imgSrc } = props

    return (
        <div className={classes.book}>
            <img src={imgSrc} className={classes.img} />
            <h3 className={classes.title}>{title}</h3>
            <div className={classes.prices}>
                <span className={classes.old}>${oldPrice}</span>
                <span className={classes.price}>${price}</span>
            </div>
            <Button text="Add to cart" isSmall={true} />
        </div>
    )
}
