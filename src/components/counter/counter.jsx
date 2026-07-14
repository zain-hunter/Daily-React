import React, {useState} from 'react'
import styles from './counter.module.css'
const counter = () => {
    const [count, setCount] = useState(0)

    function increment() {
        const newCount = count + 1
        setCount(newCount)
    }
    function decrement() {
        const newCount = count - 1
        setCount(newCount )
    }
    function jumpfive () {
        const newCount = count + 5
        setCount(newCount)
    }


  return (
    <div>
      <h1>Here is Counter</h1>
      <h1>{count}</h1>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={jumpfive}>Jump Five</button>
    </div>
  )
}

export default counter
