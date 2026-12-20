import { Header } from '../header/header.component'
import { Footer } from '../footer/footer.component'
import classes from './style.module.css'

export const Layout = ({ children }) => {
    return (
        <div className={classes.page}>
            <Header />
            <main className={classes.main}>{children}</main>
            <Footer />
        </div>
    )
}
