// theme/theme.ts
import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    golden: Palette["primary"];
    turquoise: Palette["primary"];
  }
  interface PaletteOptions {
    golden?: PaletteOptions["primary"];
    turquoise?: PaletteOptions["primary"];
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    golden: true;
    turquoise: true;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    heroTitle: true;
    heroSubtitle: true;
  }
}

// پالت رنگ برای تم دارک (مشکی-طلایی)
const darkPalette = {
  mode: "dark" as const,
  primary: {
    main: "#FFD700", // طلایی اصلی
    light: "#FFE44D", // طلایی روشن‌تر
    dark: "#C9A700", // طلایی تیره‌تر
    contrastText: "#000000",
  },
  secondary: {
    main: "#212121", // مشکی خاکستری
    light: "#424242",
    dark: "#121212",
    contrastText: "#FFD700",
  },
  golden: {
    main: "#FFD700",
    light: "#FFE44D",
    dark: "#C9A700",
    contrastText: "#000000",
  },
  turquoise: {
    main: "#B8860B", // طلایی قدیمی
    light: "#DAA520",
    dark: "#8B6914",
    contrastText: "#000000",
  },
  background: {
    default: "#000000", // مشکی کامل
    paper: "#121212", // مشکی خاکستری تیره
  },
  text: {
    primary: "#FFFFFF",
    secondary: "#C5C6C7",
    disabled: "#8A8D93",
  },
};

// پالت رنگ برای تم لایت (سفید-طلایی)
const lightPalette = {
  mode: "light" as const,
  primary: {
    main: "#FFD700", // طلایی اصلی
    light: "#FFE44D", // طلایی روشن‌تر
    dark: "#C9A700", // طلایی تیره‌تر
    contrastText: "#000000",
  },
  secondary: {
    main: "#F5F5F5", // سفید خاکستری
    light: "#FFFFFF",
    dark: "#E0E0E0",
    contrastText: "#000000",
  },
  golden: {
    main: "#FFD700",
    light: "#FFE44D",
    dark: "#C9A700",
    contrastText: "#000000",
  },
  turquoise: {
    main: "#B8860B", // طلایی قدیمی
    light: "#DAA520",
    dark: "#8B6914",
    contrastText: "#FFFFFF",
  },
  background: {
    default: "#FFFFFF", // سفید کامل
    paper: "#FAFAFA", // سفید خاکستری روشن
  },
  text: {
    primary: "#000000",
    secondary: "#424242",
    disabled: "#757575",
  },
};

// تابع ایجاد تم بر اساس حالت
export const createAppTheme = (mode: "light" | "dark") => {
  const palette = mode === "dark" ? darkPalette : lightPalette;

  return createTheme({
    palette,
    typography: {
      fontFamily: '"Vazir", "IranSans", "Tahoma", sans-serif',
      h1: {
        fontSize: "4rem",
        fontWeight: 700,
        lineHeight: 1.2,
        color: mode === "dark" ? "#FFD700" : "#000000",
        "@media (max-width: 600px)": {
          fontSize: "2.5rem",
        },
      },
      h2: {
        fontSize: "3rem",
        fontWeight: 600,
        color: mode === "dark" ? "#FFD700" : "#000000",
        "@media (max-width: 600px)": {
          fontSize: "2rem",
        },
      },
      h5: {
        fontSize: "1.5rem",
        fontWeight: 300,
        color: mode === "dark" ? "#FFFFFF" : "#000000",
      },
      body1: {
        color: mode === "dark" ? "#E0E0E0" : "#424242",
      },
      body2: {
        color: mode === "dark" ? "#BDBDBD" : "#616161",
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontFamily: '"Vazir", sans-serif',
            fontWeight: 500,
          },
        },
        variants: [
          {
            props: { variant: "contained", color: "primary" },
            style: {
              backgroundColor: palette.primary.main,
              color: palette.primary.contrastText,
              "&:hover": {
                backgroundColor: palette.primary.light,
              },
            },
          },
          {
            props: { variant: "outlined", color: "primary" },
            style: {
              borderColor: palette.primary.main,
              color: palette.primary.main,
              "&:hover": {
                borderColor: palette.primary.light,
                backgroundColor:
                  mode === "dark"
                    ? "rgba(255, 215, 0, 0.08)"
                    : "rgba(255, 215, 0, 0.12)",
              },
            },
          },
        ],
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            fontFamily: '"Vazir", sans-serif',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: mode === "dark" ? "#121212" : "#FFFFFF",
            color: mode === "dark" ? "#FFD700" : "#000000",
            boxShadow:
              mode === "dark"
                ? "0px 2px 4px rgba(255, 215, 0, 0.1)"
                : "0px 2px 4px rgba(0, 0, 0, 0.1)",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: mode === "dark" ? "#1A1A1A" : "#FFFFFF",
            border:
              mode === "dark"
                ? "1px solid rgba(255, 215, 0, 0.1)"
                : "1px solid rgba(0, 0, 0, 0.1)",
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: palette.background.paper,
            backgroundImage: "none",
          },
        },
      },
    },
  });
};

// تم پیش‌فرض
export const defaultTheme = createAppTheme("dark");
export default defaultTheme;
