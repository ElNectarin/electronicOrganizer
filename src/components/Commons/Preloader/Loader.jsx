import React from 'react'
import styles from '../Preloader/loader.module.css'

let Loader = () => {
    return <div className={styles.preloader}>
    <div className={styles.spinner}></div>
  </div>
}

export default Loader