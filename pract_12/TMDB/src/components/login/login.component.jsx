import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Logo } from '../logo/logo.component'
import { checkToken } from '../../services/tmdb.service'
import classes from './style.module.css'

export const Login = () => {
    const [token, setToken] = useState('')
    const [isShown, setIsShown] = useState(false)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!token) {
            setError('Please enter your TMDB API Read Access Token.')
            return
        }

        setIsLoading(true)

        try {
            await checkToken(token)
            localStorage.setItem('token', token)
            navigate('/dashboard')
        } catch (err) {
            setError('Unauthorized (401): Invalid API Read Access Token. Make sure you pasted the long v4 JWT Bearer token, not the short v3 API Key.')
        }

        setIsLoading(false)
    }

    return (
        <div className={classes.page}>
            <Logo isBig={true} />

            <form className={classes.card} onSubmit={handleSubmit}>
                <div className={classes.top}>
                    <div className={classes.icon}>
                        <i className="fa-solid fa-key"></i>
                    </div>
                    <div>
                        <h1 className={classes.title}>Connect to TMDB</h1>
                        <p className={classes.sub}>Authenticate with your Bearer Read Access Token</p>
                    </div>
                </div>

                {
                    error && <div className={classes.error}>
                        <i className="fa-solid fa-circle-exclamation"></i>
                        <p>{error}</p>
                    </div>
                }

                <label className={classes.label}>API Read Access Token (Bearer JWT)</label>
                <div className={classes.inputBox}>
                    <input
                        type={isShown ? 'text' : 'password'}
                        className={classes.input}
                        placeholder="eyJhbGciOiJIUzI1NiJ9..."
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                    />
                    <i
                        className={['fa-regular', isShown ? 'fa-eye-slash' : 'fa-eye', classes.eye].join(' ')}
                        onClick={() => setIsShown(!isShown)}
                    ></i>
                </div>

                <button className={classes.btn} disabled={isLoading}>
                    <i className="fa-solid fa-shield-halved"></i>
                    {isLoading ? 'Checking...' : 'Open Dashboard'}
                </button>
            </form>

            <p className={classes.note}>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
        </div>
    )
}
