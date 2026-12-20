import { useState } from 'react'
import classes from './style.module.css'

const hoursList = []
for (let i = 0; i < 24; i++) {
    hoursList.push(i)
}

const minutesList = []
for (let i = 0; i < 60; i++) {
    minutesList.push(i)
}

const addZero = (n) => n < 10 ? `0${n}` : `${n}`

export const AddForm = (props) => {
    const { addTimer } = props

    const [title, setTitle] = useState('')
    const [hours, setHours] = useState(0)
    const [minutes, setMinutes] = useState(0)
    const [seconds, setSeconds] = useState(0)

    const handleSubmit = (e) => {
        e.preventDefault()

        const total = hours * 3600 + minutes * 60 + seconds * 1

        if (total == 0) return

        addTimer(title, total)
        setTitle('')
        setHours(0)
        setMinutes(0)
        setSeconds(0)
    }

    return (
        <form className={classes.form} onSubmit={handleSubmit}>
            <h2 className={classes.head}>Add Timer</h2>

            <div className={classes.body}>
                <div className={classes.field}>
                    <label className={classes.label}>Hours</label>
                    <select className={classes.select} value={hours} onChange={(e) => setHours(e.target.value)}>
                        {
                            hoursList.map(el => <option key={el} value={el}>{addZero(el)}</option>)
                        }
                    </select>
                </div>

                <div className={classes.field}>
                    <label className={classes.label}>Minutes</label>
                    <select className={classes.select} value={minutes} onChange={(e) => setMinutes(e.target.value)}>
                        {
                            minutesList.map(el => <option key={el} value={el}>{addZero(el)}</option>)
                        }
                    </select>
                </div>

                <div className={classes.field}>
                    <label className={classes.label}>Seconds</label>
                    <select className={classes.select} value={seconds} onChange={(e) => setSeconds(e.target.value)}>
                        {
                            minutesList.map(el => <option key={el} value={el}>{addZero(el)}</option>)
                        }
                    </select>
                </div>
            </div>

            <div className={classes.titleBox}>
                <label className={classes.label}>Title</label>
                <input
                    type="text"
                    className={classes.input}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>

            <div className={classes.bottom}>
                <button className={classes.btn}>Add</button>
            </div>
        </form>
    )
}
