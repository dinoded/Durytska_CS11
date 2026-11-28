import { Logo } from '../logo/logo.component'
import { Nav } from '../nav/nav.component'
import { Cart } from '../cart/cart.component'
import classes from './style.module.css'

export const Header = () => {
    return (
        <header className={classes.header}>
            <div className={classes.inner}>
                <div className={classes.left}>
                    <Logo />
                    <Nav />
                </div>
                <Cart />
            </div>
        </header>
    )
}
