import classes from './style.module.css'

const links = ['Home', 'About', 'Contact', 'Page 1', 'Page 2', 'Store']

export const Nav = () => {
    return (
        <div className={classes.nav}>
            {
                links.map((el, index) =>
                    <a
                        href=""
                        className={[classes.link, index == 0 ? classes.active : ''].join(' ')}
                    >{el}</a>
                )
            }
        </div>
    )
}
