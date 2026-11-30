import React, { useContext } from 'react';
import clsx from 'clsx';
import styles from './hamburgerMenu.module.scss';
import { NavContext } from 'context/navContext';

export default function HamburgerMenu() {
  const { isNavShowing, setIsNavShowing } = useContext(NavContext);
  return (
    <button
      className={styles['hamburger-menu']}
      onClick={() => setIsNavShowing(!isNavShowing)}
      aria-label={isNavShowing ? 'Close menu' : 'Open menu'}
      aria-expanded={Boolean(isNavShowing)}
    >
      <div className={clsx(styles['nav-icon'], { [styles.open]: isNavShowing })}>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </button>
  );
}
