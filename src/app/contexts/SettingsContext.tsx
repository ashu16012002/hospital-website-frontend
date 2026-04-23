import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';
type TextSize = 'small' | 'default' | 'large' | 'xlarge';

interface SettingsContextType {
  theme: Theme;
  textSize: TextSize;
  toggleTheme: () => void;
  setTextSize: (size: TextSize) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as Theme) || 'light';
  });

  const [textSize, setTextSizeState] = useState<TextSize>(() => {
    const saved = localStorage.getItem('textSize');
    return (saved as TextSize) || 'default';
  });

  useEffect(() => {
    const root = document.documentElement;
    
    // Apply theme
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);

    // Apply text size
    root.setAttribute('data-text-size', textSize);
    localStorage.setItem('textSize', textSize);
  }, [theme, textSize]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setTextSize = (size: TextSize) => {
    setTextSizeState(size);
  };

  return (
    <SettingsContext.Provider value={{ theme, textSize, toggleTheme, setTextSize }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
