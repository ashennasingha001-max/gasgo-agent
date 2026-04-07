import React, { createContext, useContext, useMemo, useState } from "react";
import { DARK, LIGHT } from "../constants/colors";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);

  const value = useMemo(() => {
    return {
      isDark,
      setIsDark,
      colors: isDark ? DARK : LIGHT,
    };
  }, [isDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
