import React, { createContext, useContext, useState } from 'react';

interface PreloaderContextValue {
  preloaderDone: boolean;
  markPreloaderDone: () => void;
}

const PreloaderContext = createContext<PreloaderContextValue>({
  preloaderDone: true,
  markPreloaderDone: () => {},
});

export const PreloaderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preloaderDone, setPreloaderDone] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  return (
    <PreloaderContext.Provider
      value={{
        preloaderDone,
        markPreloaderDone: () => setPreloaderDone(true),
      }}
    >
      {children}
    </PreloaderContext.Provider>
  );
};

export const usePreloaderStatus = () => useContext(PreloaderContext);
