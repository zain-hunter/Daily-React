import React from 'react'
import styles from './cards.module.css'
import Ccards from './Ccards.jsx'

const Cards = (props) => {
  return (
    <div>
      <h1>Some of the Practice products</h1>
      <div className={styles.container}>

        {props.products.map((product, index) => (
          <Ccards key={index} products={product} />
        ))}
      </div>
    </div>
  )
}

export default Cards
