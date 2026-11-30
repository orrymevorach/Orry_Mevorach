import React, { useState, createContext, useContext } from 'react';
import { ScreenWidthContext } from 'context/screenWidthContext';

export const NavContext = createContext('nav');

export default function NavContextProvider({ children }) {
  const { isMobile } = useContext(ScreenWidthContext);
  const [isNavShowing, setIsNavShowing] = useState(!isMobile);
  const [previousIsMobile, setPreviousIsMobile] = useState(isMobile);

  // When the screen crosses the mobile breakpoint, reset the nav: show it on
  // desktop and hide it on mobile until the visitor opens the hamburger menu.
  // Updating state here during render, instead of in an effect, avoids an
  // extra render with the old nav visibility.
  if (isMobile !== previousIsMobile) {
    setPreviousIsMobile(isMobile);
    setIsNavShowing(!isMobile);
  }

  return (
    <NavContext.Provider value={{ isNavShowing, setIsNavShowing }}>
      {children}
    </NavContext.Provider>
  );
}
