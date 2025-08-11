import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'light' | 'dark';
type FontStyle = 'default' | 'serif' | 'mono';

interface ThemeContextType {
  theme: Theme;
  fontStyle: FontStyle;
  toggleTheme: () => void;
  setFontStyle: (font: FontStyle) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('light');
  const [fontStyle, setFontStyleState] = useState<FontStyle>('default');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme;
    const savedFont = localStorage.getItem('fontStyle') as FontStyle;
    
    if (savedTheme) setTheme(savedTheme);
    if (savedFont) setFontStyleState(savedFont);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('fontStyle', fontStyle);
    document.documentElement.className = document.documentElement.className
      .replace(/font-(default|serif|mono)/, '')
      + ` font-${fontStyle}`;
  }, [fontStyle]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setFontStyle = (font: FontStyle) => {
    setFontStyleState(font);
  };

  return (
    <ThemeContext.Provider value={{ theme, fontStyle, toggleTheme, setFontStyle }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};