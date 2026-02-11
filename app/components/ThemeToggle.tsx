"use client";

import { useTheme } from "@mui/material";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useThemeMode } from "../ThemeRegistry";

export default function ThemeToggle() {
  const { mode, toggleTheme } = useThemeMode();
  const [mounted, setMounted] = useState(false);
  const theme = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // افکت انیمیشن حباب
  const bubbleVariants = {
    light: {
      x: 0,
      scale: 1,
      backgroundColor: theme.palette.golden.main,
      boxShadow: "0 2px 8px rgba(255, 215, 0, 0.4)",
    },
    dark: {
      x: 24,
      scale: 0.9,
      backgroundColor: "#424242",
      boxShadow: "0 2px 8px rgba(255, 215, 0, 0.3)",
    },
  };

  // افکت انیمیشن زمینه
  const backgroundVariants = {
    light: {
      backgroundColor: "#FAFAFA",
      border: `1px solid ${theme.palette.golden.light}50`,
    },
    dark: {
      backgroundColor: "#212121",
      border: `1px solid ${theme.palette.golden.main}30`,
    },
  };

  // افکت انیمیشن آیکون
  const iconVariants = {
    light: {
      opacity: 1,
      rotate: 0,
      scale: 1,
    },
    dark: {
      opacity: 1,
      rotate: 180,
      scale: 1,
    },
  };

  // رنگ‌های داینامیک
  const getColors = () => {
    if (mode === "dark") {
      return {
        sunIcon: "#FFD700",
        moonIcon: "#90CDF4",
        sunStatic: "#A0AEC0",
        moonStatic: "#90CDF4",
      };
    } else {
      return {
        sunIcon: "#FFFFFF",
        moonIcon: "#4A5568",
        sunStatic: "#F6E05E",
        moonStatic: "#CBD5E0",
      };
    }
  };

  const colors = getColors();

  if (!mounted) {
    return (
      <div
        className="w-14 h-8 rounded-full animate-pulse"
        style={{
          backgroundColor:
            theme.palette.mode === "dark" ? "#424242" : "#E0E0E0",
        }}
      />
    );
  }

  return (
    <motion.div
      className="relative flex items-center cursor-pointer select-none"
      onClick={toggleTheme}
      whileTap={{ scale: 0.95 }}
      initial={false}
      animate={mode === "light" ? "light" : "dark"}
      title={mode === "light" ? "تغییر به تم تیره" : "تغییر به تم روشن"}
    >
      {/* زمینه سوئیچ */}
      <motion.div
        className="w-14 h-8 rounded-full relative overflow-hidden"
        variants={backgroundVariants}
        transition={{ duration: 0.3 }}
        style={{
          boxShadow:
            mode === "dark"
              ? "0 2px 4px rgba(255, 215, 0, 0.1)"
              : "0 2px 4px rgba(0, 0, 0, 0.1)",
        }}
      >
        {/* افکت گرادیانت */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              mode === "dark"
                ? "linear-gradient(135deg, #FFD700 0%, #B8860B 100%)"
                : "linear-gradient(135deg, #FFD700 0%, #FFE44D 100%)",
          }}
        />

        {/* حباب متحرک */}
        <motion.div
          className="absolute top-1 left-1 w-6 h-6 rounded-full flex items-center justify-center"
          variants={bubbleVariants}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 25,
          }}
        >
          {/* آیکون داخل حباب */}
          <motion.div
            variants={iconVariants}
            transition={{ duration: 0.3 }}
            style={{
              color: mode === "light" ? "#000000" : "#000000",
            }}
          >
            {mode === "light" ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </motion.div>
        </motion.div>

        {/* آیکون‌های ثابت در دو طرف */}
        <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
          <LightModeIcon
            sx={{
              fontSize: 14,
              color: mode === "light" ? colors.sunStatic : colors.sunStatic,
            }}
          />
        </div>
        <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
          <DarkModeIcon
            sx={{
              fontSize: 14,
              color: mode === "dark" ? colors.moonStatic : colors.moonStatic,
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
