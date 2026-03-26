import { createContext, useContext, useState, ReactNode } from 'react';

type AppContextType = {
  trackingId: string;
  setTrackingId: (id: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [trackingId, setTrackingId] = useState('');

  return (
    <AppContext.Provider value={{ trackingId, setTrackingId }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
