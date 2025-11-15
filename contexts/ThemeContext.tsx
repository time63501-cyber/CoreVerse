import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';

type Theme = 'light' | 'dark';

// FIX: Export ACCENT_COLORS object for the color picker to consume. This resolves the import error in AccentColorPicker.tsx.
export const ACCENT_COLORS: { [key: string]: string } = {
  amber: '#f59e0b',
  rose: '#f43f5e',
  teal: '#14b8a6',
  indigo: '#6366f1',
};

// FIX: Add accentColor and setAccentColor to the context type to make them available via the useTheme hook.
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  accentColor: string;
  setAccentColor: (color: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('light');
  // FIX: Add state for managing the accent color. Default to amber.
  const [accentColor, setAccentColor] = useState<string>(ACCENT_COLORS.amber);

  // Effect for initializing theme and accent color from localStorage or system preference
  useEffect(() => {
    // Theme initialization
    const storedTheme = localStorage.getItem('theme') as Theme | null;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (storedTheme) {
      setTheme(storedTheme);
    } else if (prefersDark) {
      setTheme('dark');
    } else {
      setTheme('light');
    }

    // Accent color initialization
    const storedAccentColor = localStorage.getItem('accentColor');
    if (storedAccentColor && Object.values(ACCENT_COLORS).includes(storedAccentColor)) {
      setAccentColor(storedAccentColor);
    }
  }, []);

  // Effect to apply theme class and save to localStorage
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  // FIX: Add an effect to apply accent color as a CSS variable and save to localStorage.
  useEffect(() => {
    const root = window.document.documentElement;
    root.style.setProperty('--accent-color', accentColor);
    localStorage.setItem('accentColor', accentColor);
  }, [accentColor]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    // FIX: Provide accentColor state and setter to the context.
    <ThemeContext.Provider value={{ theme, toggleTheme, accentColor, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
