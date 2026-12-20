import { useState, useEffect, useRef } from 'react'
import { ProgressBar } from '../progressBar/progressBar.component'
import classes from './style.module.css'

const addZero = (n) => n < 10 ? `0${n}` : `${n}`

const formatTime = (s) => {
    const h = Math.floor(s / 3600)
    const m = Math.floor(s % 3600 / 60)
    const sec = s % 60
    return `${addZero(h)}:${addZero(m)}:${addZero(sec)}`
}

export const Timer = (props) => {
    const { id, title, seconds, deleteTimer } = props

    const [left, setLeft] = useState(seconds)
    const [isRunning, setIsRunning] = useState(true)
    const timerRef = useRef(null)

    const start = () => {
        if (timerRef.current) return
        timerRef.current = setInterval(() => {
            setLeft(prev => prev > 0 ? prev - 1 : 0)
        }, 1000)
        setIsRunning(true)
    }

    const stop = () => {
        clearInterval(timerRef.current)
        timerRef.current = null
        setIsRunning(false)
    }

    useEffect(() => {
        start()
        return () => stop()
    }, [])

    useEffect(() => {
        if (left == 0) {
            stop()
        }
    }, [left])

    const percent = (seconds - left) / seconds * 100

    return (
        <div>
            <div className={classes.top}>
                <span className={classes.time}>{formatTime(left)}</span>
                <button
                    className={[classes.btn, classes.dark].join(' ')}
                    onClick={isRunning ? stop : start}
                    disabled={left == 0}
                >
                    {isRunning ? 'Pause' : 'Resume'}
                </button>
                <button
                    className={[classes.btn, classes.light].join(' ')}
                    onClick={() => deleteTimer(id)}
                >
                    Delete
                </button>
            </div>

            <p className={classes.title}>{title} ({formatTime(seconds)})</p>

            <ProgressBar percent={percent} />
        </div>
    )
}
