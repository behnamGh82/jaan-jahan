"use client";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "motion/react";
import { useState } from "react";
import Toolbar from "@mui/material/Toolbar";
import ThemeToggle from "./ThemeToggle";
import { Box, useTheme } from "@mui/material";
import { useThemeMode } from "../ThemeRegistry";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

export default function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [state, setState] = useState(false);
  const { mode } = useThemeMode();
  const pathName = usePathname();
  const router = useRouter();
  const theme = useTheme();

  const switchTheme = () => {
    setState((prev) => !prev);
  };

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (current > previous && current > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const headerStyles = {
    backgroundColor:
      mode === "dark" ? "rgba(0, 0, 0, 0.9)" : "rgba(255, 255, 255, 0.9)",
    borderBottom:
      mode === "dark"
        ? "1px solid rgba(255, 215, 0, 0.1)"
        : "1px solid rgba(0, 0, 0, 0.1)",
    boxShadow:
      mode === "dark"
        ? "0 4px 20px rgba(255, 215, 0, 0.15)"
        : "0 4px 20px rgba(0, 0, 0, 0.1)",
  };

  return (
    <>
      <motion.header
        className="headeranimation"
        animate={{ y: hidden ? -140 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={headerStyles}
      >
        <Toolbar className="flex gap-3 items-center h-full">
          <Box
            onClick={() => {
              router.push("/");
            }}
          >
            <ModeExample
              className={
                pathName === "/"
                  ? "text-[#FFD700] cursor-pointer"
                  : "cursor-pointer"
              }
              mode="popLayout"
              icon={<WaitIcon />}
              title="خانه"
              state={state}
            />
          </Box>
          <Box
            onClick={() => {
              router.push("/mythology");
            }}
          >
            <ModeExample
              className={
                pathName.startsWith("/mythology")
                  ? "text-[#FFD700] cursor-pointer"
                  : "cursor-pointer"
              }
              mode="popLayout"
              icon={<WaitIcon />}
              title="اساطیر"
              state={state}
            />
          </Box>
          <Box className="flex justify-end mr-auto">
            <ThemeToggle />
          </Box>
        </Toolbar>
      </motion.header>
    </>
  );
}

function ModeExample({
  mode,
  icon,
  title,
  state,
  className,
}: {
  mode: "sync" | "wait" | "popLayout";
  icon: React.ReactNode;
  title: string;
  state: boolean;
  className: string;
}) {
  const defaultEase = [0.26, 0.02, 0.23, 0.94];
  const motionProps = {
    // style: {
    //   ...baseCircleStyle,
    //   backgroundColor: state ? "#f5f5f5" : "transparent",
    //   color: state ? "#0f1115" : "#f5f5f5",
    //   border: state ? "2px solid #1d2628" : "2px solid #f5f5f5",
    // },
    initial: { opacity: 0, scale: 0.6 },
    animate: {
      opacity: 1,
      scale: 1,
      ease: mode === "wait" ? [0.02, 0.35, 0.25, 0.99] : defaultEase,
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      ease: mode === "wait" ? [0.46, 0.04, 0.97, 0.44] : defaultEase,
    },
    transition: { duration: 0.3 },
  };

  return (
    <AnimatePresence mode={mode}>
      <motion.div className={className} key={String(state)} {...motionProps}>
        {title}
      </motion.div>
    </AnimatePresence>
  );
}

const baseCircleStyle: React.CSSProperties = {
  width: "40px",
  height: "40px",
  padding: 5,
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  willChange: "transform",
  boxSizing: "border-box",
  flexShrink: 0,
};
function WaitIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2v4" />
      <path d="m16.2 7.8 2.9-2.9" />
      <path d="M18 12h4" />
      <path d="m16.2 16.2 2.9 2.9" />
      <path d="M12 18v4" />
      <path d="m4.9 19.1 2.9-2.9" />
      <path d="M2 12h4" />
      <path d="m4.9 4.9 2.9 2.9" />
    </svg>
  );
}
