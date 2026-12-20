import { Link, useNavigate } from 'react-router-dom'
import { Logo } from '../logo/logo.component'
import classes from './style.module.css'

export const Header = () => {
    const navigate = useNavigate()

    const logout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    return (
        <header className={classes.header}>
            <Link to="/dashboard">
                <Logo />
            </Link>
            <button className={classes.btn} onClick={logout}>
                <i className="fa-solid fa-arrow-right-from-bracket"></i>
                Logout
            </button>
        </header>
    )
}
