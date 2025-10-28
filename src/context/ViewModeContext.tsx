'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type ViewMode = 'cli' | 'gui';

interface ViewModeContextType {
  viewMode: ViewMode;
  toggleViewMode: () => void;
}

const ViewModeContext = createContext<ViewModeContextType | undefined>(undefined);

export const ViewModeProvider = ({ children }: { children: ReactNode }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('cli');

  useEffect(() => {
    const savedMode = localStorage.getItem('viewMode') as ViewMode | null;
    if (savedMode) {
      setViewMode(savedMode);
    }
  }, []);

  const toggleViewMode = () => {
    setViewMode((prevMode) => {
      const newMode = prevMode === 'cli' ? 'gui' : 'cli';
      localStorage.setItem('viewMode', newMode);
      // We need to reload to apply the correct view conditionally.
      // A more advanced implementation might use CSS variables or dynamic components
      // to avoid a full reload, but this is a simple and effective start.
      window.location.reload();
      return newMode;
    });
  };

  // On initial load, if we are in the browser, check the storage.
  // This prevents a flash of the default 'cli' content if 'gui' is saved.
  useEffect(() => {
    const savedMode = localStorage.getItem('viewMode') as ViewMode | null;
    if (savedMode && savedMode !== viewMode) {
      setViewMode(savedMode);
    }
  }, [viewMode]);
  
  // A simple provider that doesn't show content until the mode is determined.
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);


  const value = { viewMode, toggleViewMode };

  if (!isMounted) {
    return null; // Or a loading spinner
  }

  return (
    <ViewModeContext.Provider value={value}>
      {children}
    </ViewModeContext.Provider>
  );
};

export const useViewMode = () => {
  const context = useContext(ViewModeContext);
  if (context === undefined) {
    throw new Error('useViewMode must be used within a ViewModeProvider');
  }
  return context;
};
