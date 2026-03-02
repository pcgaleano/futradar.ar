'use client';

import { createContext, useContext, useState } from 'react';

interface NavContextValue {
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const NavContext = createContext<NavContextValue>({
  drawerOpen: false,
  setDrawerOpen: () => {},
  searchOpen: false,
  setSearchOpen: () => {},
});

export function useNav() {
  return useContext(NavContext);
}

export function NavProvider({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <NavContext.Provider value={{ drawerOpen, setDrawerOpen, searchOpen, setSearchOpen }}>
      {children}
    </NavContext.Provider>
  );
}
