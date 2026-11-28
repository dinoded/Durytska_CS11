import featuredSrc from '../../assets/book-7.png'
import classes from './style.module.css'

export const Featured = () => {
    return (
        <section className={classes.section}>
            <div className={classes.text}>
                <h2 className={classes.title}>Featured Books for Thoughtful Living</h2>
                <p className={classes.desc}>Discover a carefully selected collection of inspiring books about personal growth, creativity, nature, and the quiet moments that shape everyday life. Each title combines thoughtful writing with elegant botanical design, making these books meaningful reads and beautiful additions to any home library.</p>
                <h3 className={classes.book}>The Quiet Season</h3>
                <p className={classes.author}>By Maya Ellison</p>
            </div>
            <div className={classes.imgBox}>
                <img src={featuredSrc} className={classes.img} />
            </div>
        </section>
    )
}
