"use client";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { StyledEngineProvider } from "@mui/material/styles";
import { createContext, useContext, useEffect, useState } from "react";
import { createAppTheme } from "./theme";

interface ThemeContextType {
  mode: "light" | "dark";
  toggleTheme: () => void;
  setMode: (mode: "light" | "dark") => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useThemeMode = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeMode must be used within ThemeRegistry");
  }
  return context;
};

interface ThemeRegistryProps {
  children: React.ReactNode;
}

export default function ThemeRegistry({ children }: ThemeRegistryProps) {
  const [mode, setMode] = useState<"light" | "dark">("dark");
  const [mounted, setMounted] = useState(false);

  // مقداردهی اولیه از localStorage یا preference سیستم
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark";
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    if (savedTheme) {
      setMode(savedTheme);
    } else if (prefersDark) {
      setMode("dark");
    } else {
      setMode("light");
    }

    setMounted(true);
  }, []);

  // ذخیره theme در localStorage هنگام تغییر
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("theme", mode);
      document.documentElement.setAttribute("data-theme", mode);
    }
  }, [mode, mounted]);

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const theme = createAppTheme(mode);

  return (
    <StyledEngineProvider injectFirst>
      <AppRouterCacheProvider options={{ key: "css" }}>
        <ThemeContext.Provider value={{ mode, toggleTheme, setMode }}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </ThemeContext.Provider>
      </AppRouterCacheProvider>
    </StyledEngineProvider>
  );
}
