import { useState, useRef } from 'react'
import { AddForm } from './components/addForm/addForm.component'
import { Timer } from './components/timer/timer.component'
import classes from './App.module.css'

function App() {
  const [timers, setTimers] = useState([])
  const idRef = useRef(0)

  const addTimer = (title, seconds) => {
    idRef.current += 1
    setTimers([...timers, { id: idRef.current, title, seconds }])
  }

  const deleteTimer = (id) => {
    setTimers(timers.filter(el => el.id != id))
  }

  return (
    <div className={classes.page}>
      <AddForm addTimer={addTimer} />

      <main className={classes.main}>
        {
          timers.map(el =>
            <Timer
              key={el.id}
              id={el.id}
              title={el.title}
              seconds={el.seconds}
              deleteTimer={deleteTimer}
            />
          )
        }
      </main>
    </div>
  )
}

export default App
