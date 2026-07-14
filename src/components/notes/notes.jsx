import React from 'react'
import styles from './notes.module.css'

const Notes = () => {
    const [title, setTitle] = React.useState('')
    const [note, setNote] = React.useState('')

    const [task, setTask] = React.useState([])


    const submitHandler = (e) => {
        e.preventDefault()
        const newTask = {
            title: title,
            note: note
        }
        setTask([...task, newTask])
        setTitle('')
        setNote('')
    }

    return (
        <div className={styles.notes}>
            <form action="" onSubmit={(e) => submitHandler(e)}>
                <input type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                >

                </textarea>
                <button
                    type="submit"
                >Add Note
                </button>
            </form>
            <div className={styles.notebook}>
                {task.map((item, index) => (
                    <div className={styles.note} key={index}>
                        <h3>{item.title}</h3>
                        <p>{item.note}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Notes
