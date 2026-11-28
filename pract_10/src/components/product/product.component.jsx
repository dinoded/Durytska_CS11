import productSrc from '../../assets/book-8.png'
import classes from './style.module.css'

export const Product = () => {
    return (
        <section className={classes.section}>
            <div className={classes.imgBox}>
                <img src={productSrc} className={classes.img} />
            </div>
            <div className={classes.text}>
                <h2 className={classes.title}>Hold Still</h2>
                <p className={classes.author}>By Jonah Reeves</p>
                <p className={classes.desc}>Through short essays and personal observations, Hold Still invites readers to pause, breathe, and become more present. This thoughtful collection is ideal for anyone looking for calm, clarity, and a more intentional approach to daily life.</p>
                <p className={classes.info}><span className={classes.bold}>Genre:</span> Essays & Reflections</p>
                <p className={classes.info}><span className={classes.bold}>Price:</span> $26.00</p>
            </div>
        </section>
    )
}
