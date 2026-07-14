import React from 'react'
import styles from './cards.module.css'

const Ccards = (props) => {
  return (
    <>
    <div className={styles.card}  >
            <img src={props.products.img} alt="loading..." />
            <div className={styles.id}>{props.products.name}</div>
            <div className={styles.price}>{props.products.price}</div>
            <button className={styles.btn}>Add to Cart</button>
        </div>
    </>
  )
}

export default Ccards
