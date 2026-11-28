import heroSrc from '../../assets/two-new-books-wrappers-4.jpg'
import { Button } from '../button/button.component'
import classes from './style.module.css'

export const Hero = () => {
    return (
        <section className={classes.hero}>
            <div className={classes.text}>
                <p className={classes.reviews}>Over 4000 Amazon Reviews</p>
                <h1 className={classes.title}>Best selling book</h1>
                <p className={classes.desc}>Our bookstore is a welcoming place for readers, writers, and curious minds.</p>
                <Button text="View more" />
            </div>
            <div className={classes.imgBox}>
                <img src={heroSrc} className={classes.img} />
            </div>
        </section>
    )
}
