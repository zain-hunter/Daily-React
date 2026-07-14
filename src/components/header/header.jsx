import React from 'react'
import styles from './header.module.css'

const Header = () => {
  return (
    <div>
      <nav className={styles.navbar}>
        <a href="#" className={styles['nav-logo']}>MyLogo</a>

        <ul className={styles['nav-links']}>
          <li><a href="#" className={styles['nav-item']}>Home</a></li>
          <li><a href="#" className={styles['nav-item']}>About</a></li>
          <li><a href="#" className={styles['nav-item']}>Services</a></li>
          <li><a href="#" className={styles['nav-item']}>Contact</a></li>
        </ul>

        <div className={styles['nav-auth']}>
          <a href="#" className={styles['btn-login']}>Login</a>
        </div>
      </nav>
    </div>
  )
}

export default Header
