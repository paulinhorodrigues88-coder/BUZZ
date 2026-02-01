
import React from 'react';
import { ThemeType } from '../types';

interface ThemeWrapperProps {
  theme: ThemeType;
  children: React.ReactNode;
}

export const ThemeWrapper: React.FC<ThemeWrapperProps> = ({ theme, children }) => {
  const getThemeClasses = () => {
    switch (theme) {
      case ThemeType.DARK:
        return 'bg-slate-900 text-slate-100';
      case ThemeType.BLUE:
        return 'bg-blue-900 text-white';
      case ThemeType.WHITE:
      default:
        return 'bg-slate-50 text-slate-900';
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${getThemeClasses()}`}>
      {children}
    </div>
  );
};
