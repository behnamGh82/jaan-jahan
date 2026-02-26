"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  useTheme,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { keyframes } from "@emotion/react";
import { useThemeMode } from "../ThemeRegistry";

// ===== انیمیشن شعله =====
const flameFlicker = keyframes`
  0%, 100% { opacity: 0.9; filter: blur(0.5px); }
  50% { opacity: 1; filter: blur(1px) brightness(1.2); }
`;

// ===== مسیر ویدیو =====
const FALLBACK_VIDEO_URL = "/landing.mp4";
const DARK_THEME_VIDEO = "/landing.mp4";
const LIGHT_THEME_VIDEO = "/landing.mp4";

const HeroSection: React.FC = () => {
  const theme = useTheme();
  const { mode } = useThemeMode();

  // ===== Refs =====
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  // ===== State =====
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [currentComponent, setCurrentComponent] = useState(0);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [videoSource, setVideoSource] = useState<string>("");
  const [hasReachedEnd, setHasReachedEnd] = useState(false);
  const [isHeroVisible, setIsHeroVisible] = useState(false); // مقدار اولیه false

  // ===== رنگ‌های داینامیک =====
  const getThemeColors = () => {
    if (mode === "dark") {
      return {
        primary: theme.palette.golden.main,
        secondary: theme.palette.turquoise.main,
        background: "rgba(0, 0, 0, 0.4)",
        textPrimary: theme.palette.text.primary,
        textSecondary: theme.palette.text.secondary,
        gradient: `linear-gradient(45deg, ${theme.palette.golden.main}, ${theme.palette.turquoise.main})`,
        overlay: "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))",
        buttonGradient: `linear-gradient(45deg, ${theme.palette.golden.dark}, ${theme.palette.golden.main})`,
        stars: [
          theme.palette.golden.light,
          theme.palette.turquoise.light,
          "white",
          "white",
          theme.palette.golden.main,
        ],
      };
    } else {
      return {
        primary: theme.palette.primary.main,
        secondary: theme.palette.secondary.main,
        background: "rgba(255, 255, 255, 0.4)",
        textPrimary: theme.palette.text.primary,
        textSecondary: theme.palette.text.secondary,
        gradient: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
        overlay: "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))",
        buttonGradient: `linear-gradient(45deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
        stars: [
          theme.palette.primary.light,
          theme.palette.secondary.light,
          "#000000",
          "#000000",
          theme.palette.primary.main,
        ],
      };
    }
  };
  const colors = getThemeColors();

  // ===== آرایه کامپوننت‌ها (محتوای مرحله‌ای) =====
  const components = [
    {
      id: 1,
      content: (
        <motion.div
          key="title"
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ marginTop: "auto", paddingTop: "10rem" }}
        >
          <Typography
            variant="h1"
            sx={{
              fontFamily: '"Mirza", "Vazir", serif',
              background: colors.gradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textFillColor: "transparent",
              textShadow: `0 0 30px ${colors.primary}44`,
              fontSize: { xs: "3rem", md: "4.5rem" },
              animation: `${flameFlicker} 3s ease-in-out infinite`,
            }}
          >
            جانِ جهان
          </Typography>
        </motion.div>
      ),
    },
    {
      id: 2,
      content: (
        <motion.div
          key="subtitle"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Typography
            variant="h5"
            sx={{
              mt: 3,
              color: colors.secondary,
              fontWeight: 300,
              letterSpacing: "0.2em",
              textShadow: `0 0 20px ${colors.secondary}44`,
            }}
          >
            دریچه‌ای به اساطیر و شعر پارسی
          </Typography>
        </motion.div>
      ),
    },
    {
      id: 3,
      content: (
        <motion.div
          key="description"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.7, ease: "backOut" }}
        >
          <Typography
            variant="body1"
            sx={{
              maxWidth: "800px",
              color: colors.textSecondary,
              fontSize: "1.3rem",
              lineHeight: 2,
              backdropFilter: "blur(10px)",
              backgroundColor:
                mode === "dark"
                  ? "rgba(10, 16, 40, 0.5)"
                  : "rgba(255, 255, 255, 0.5)",
              padding: 4,
              borderRadius: 4,
              border: `1px solid ${colors.primary}33`,
              boxShadow:
                mode === "dark"
                  ? `0 10px 30px rgba(0, 0, 0, 0.3)`
                  : `0 10px 30px rgba(0, 0, 0, 0.1)`,
            }}
          >
            در این سرزمین افسانه‌ها، جاودانه‌ها به سخن درمی‌آیند و شعر، زبان
            گفت‌وگو با تاریخ می‌شود. از فردوسی تا حافظ، از رستم تا سیمرغ، سفری
            به اعماق فرهنگ ایران زمین.
          </Typography>
        </motion.div>
      ),
    },
    {
      id: 4,
      content: (
        <motion.div
          key="buttons"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <Stack direction={{ xs: "column", sm: "row" }} spacing={3}>
            <Button
              component={motion.button}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 0 30px ${colors.primary}`,
              }}
              whileTap={{ scale: 0.95 }}
              variant="contained"
              color={mode === "dark" ? "golden" : "primary"}
              size="large"
              sx={{
                px: 6,
                py: 1.8,
                borderRadius: 2,
                fontSize: "1.2rem",
                fontWeight: 600,
                background: colors.buttonGradient,
              }}
            >
              آغاز سفر
            </Button>
            <Button
              component={motion.button}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 0 30px ${colors.secondary}`,
              }}
              whileTap={{ scale: 0.95 }}
              variant="outlined"
              color={mode === "dark" ? "turquoise" : "secondary"}
              size="large"
              sx={{
                px: 6,
                py: 1.8,
                borderRadius: 2,
                fontSize: "1.2rem",
                borderWidth: 2,
                borderColor: colors.secondary,
                color: colors.secondary,
                "&:hover": {
                  borderWidth: 2,
                  borderColor: colors.secondary,
                  backgroundColor: `${colors.secondary}15`,
                },
              }}
            >
              گالری آثار
            </Button>
          </Stack>
        </motion.div>
      ),
    },
    // {
    //   id: 5,
    //   content: (
    //     <motion.div
    //       key="flame"
    //       initial={{ opacity: 0, scale: 0 }}
    //       animate={{ opacity: 1, scale: 1 }}
    //       exit={{ opacity: 0, scale: 0 }}
    //       transition={{
    //         type: "spring",
    //         stiffness: 100,
    //         damping: 15,
    //         mass: 0.8,
    //       }}
    //     >
    //       {mode === "dark" ? (
    //         <Box
    //           sx={{
    //             position: "absolute",
    //             top: "50%",
    //             left: "50%",
    //             transform: "translate(-50%, -50%)",
    //             width: "300px",
    //             height: "500px",
    //             zIndex: 2,
    //             filter: "blur(1px)",
    //           }}
    //         >
    //           <Box
    //             component={motion.div}
    //             animate={{
    //               scale: [1, 1.05, 1],
    //               rotate: [-2, 2, -2],
    //             }}
    //             transition={{
    //               duration: 3,
    //               repeat: Infinity,
    //               ease: "easeInOut",
    //             }}
    //             sx={{
    //               position: "absolute",
    //               top: 0,
    //               left: "50%",
    //               transform: "translateX(-50%)",
    //               width: "120px",
    //               height: "200px",
    //               background: `linear-gradient(to top,
    //                 transparent 0%,
    //                 ${theme.palette.golden.light} 30%,
    //                 ${theme.palette.golden.main} 70%,
    //                 ${theme.palette.secondary.main} 100%)`,
    //               borderRadius: "50% 50% 20% 20%",
    //               animation: `${flameFlicker} 2s ease-in-out infinite`,
    //               boxShadow: `
    //                 0 0 60px ${theme.palette.golden.main},
    //                 0 0 100px ${theme.palette.secondary.main}44,
    //                 0 0 140px ${theme.palette.primary.main}22
    //               `,
    //             }}
    //           />
    //         </Box>
    //       ) : (
    //         <Box
    //           sx={{
    //             position: "absolute",
    //             top: "50%",
    //             left: "50%",
    //             transform: "translate(-50%, -50%)",
    //             width: "300px",
    //             height: "300px",
    //             zIndex: 2,
    //           }}
    //         >
    //           <Box
    //             component={motion.div}
    //             animate={{
    //               rotate: 360,
    //             }}
    //             transition={{
    //               duration: 20,
    //               repeat: Infinity,
    //               ease: "linear",
    //             }}
    //             sx={{
    //               position: "absolute",
    //               top: 0,
    //               left: 0,
    //               width: "100%",
    //               height: "100%",
    //               background: `conic-gradient(
    //                 from 0deg,
    //                 ${theme.palette.primary.light} 0deg,
    //                 ${theme.palette.secondary.light} 90deg,
    //                 ${theme.palette.primary.main} 180deg,
    //                 ${theme.palette.secondary.main} 270deg,
    //                 ${theme.palette.primary.light} 360deg
    //               )`,
    //               borderRadius: "50%",
    //               filter: "blur(20px)",
    //               opacity: 0.3,
    //             }}
    //           />
    //         </Box>
    //       )}
    //     </motion.div>
    //   ),
    // },
  ];

  // ===== تنظیم منبع ویدیو =====
  useEffect(() => {
    const videoSrc = mode === "dark" ? DARK_THEME_VIDEO : LIGHT_THEME_VIDEO;
    const testVideo = new Image();
    testVideo.src = videoSrc;
    testVideo.onload = () => setVideoSource(videoSrc);
    testVideo.onerror = () => setVideoSource(FALLBACK_VIDEO_URL);
  }, [mode]);

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      const videoDuration = videoRef.current.duration;
      if (videoDuration && isFinite(videoDuration)) {
        setDuration(videoDuration);
      }
      setIsVideoReady(true);
    }
  };

  const handleVideoError = () => {
    console.log("استفاده از ویدیوی جایگزین");
    setVideoSource(FALLBACK_VIDEO_URL);
  };

  // ===== تشخیص اولیه visibility (برای رفع مشکل رفرش) =====
  useEffect(() => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    setIsHeroVisible(isVisible);
  }, []);

  // ===== تشخیص visibility با IntersectionObserver =====
  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // ===== به‌روزرسانی وضعیت «پایان انیمیشن» =====
  useEffect(() => {
    setHasReachedEnd(currentComponent === components.length - 1);
  }, [currentComponent, components.length]);

  // ===== کنترل قفل اسکرول با preventDefault روی ایونت‌ها (بدون تغییر overflow بدنه) =====
  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    // اگر hero دیده نمی‌شود یا انیمیشن تمام شده → گوش‌دهنده را فعال نکن
    if (!isHeroVisible || hasReachedEnd) {
      return;
    }

    const preventDefaultHandler = (e: Event) => {
      e.preventDefault();
    };

    const wheelHandler = (e: WheelEvent) => {
      e.preventDefault();
      setCurrentTime((prevTime) => {
        const delta = e.deltaY > 0 ? 1 : -1;
        const newTime = Math.max(0, Math.min(duration, prevTime + delta));

        const componentIndex = Math.floor(
          (newTime / duration) * components.length
        );
        const newComponentIndex = Math.min(
          components.length - 1,
          Math.max(0, componentIndex)
        );

        if (newComponentIndex !== currentComponent) {
          setCurrentComponent(newComponentIndex);
        }

        return newTime;
      });
    };

    // ممانعت از اسکرول با ماوس و تاچ
    container.addEventListener("wheel", wheelHandler, { passive: false });
    container.addEventListener("touchmove", preventDefaultHandler, {
      passive: false,
    });

    return () => {
      container.removeEventListener("wheel", wheelHandler);
      container.removeEventListener("touchmove", preventDefaultHandler);
    };
  }, [
    isHeroVisible,
    hasReachedEnd,
    duration,
    components.length,
    currentComponent,
  ]);

  // ===== همگام‌سازی زمان ویدیو با currentTime =====
  useEffect(() => {
    if (videoRef.current && isVideoReady && !hasReachedEnd) {
      videoRef.current.currentTime = currentTime;
    }
  }, [currentTime, isVideoReady, hasReachedEnd]);

  // ===== ریست انیمیشن =====
  const handleReset = useCallback(() => {
    setCurrentTime(0);
    setCurrentComponent(0);
    setHasReachedEnd(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <Box
      ref={sectionRef}
      sx={{
        position: "relative",
        height: "100vh",
        width: "100%",
        overflow: "hidden", // فقط برای مخفی کردن محتوای خارج از کادر
        background: mode === "dark" ? "black" : "white",
      }}
    >
      {/* ویدیوی پس‌زمینه */}
      {videoSource && (
        <video
          ref={videoRef}
          src={videoSource}
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          onError={handleVideoError}
          playsInline
          muted
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
            filter: "brightness(0.7)",
          }}
        />
      )}

      {/* لایه تیره */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: colors.overlay,
          zIndex: 1,
        }}
      />

      {/* محتوای اصلی (کامپوننت‌های مرحله‌ای) */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 3,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <AnimatePresence mode="wait">
          <Stack spacing={6} alignItems="center" sx={{ width: "100%" }}>
            {components.slice(0, currentComponent + 1).map((component) => (
              <React.Fragment key={component.id}>
                {component.content}
              </React.Fragment>
            ))}
          </Stack>
        </AnimatePresence>

        {/* راهنمای اسکرول (تا قبل از آخرین مرحله) */}
        {isHeroVisible &&
          !hasReachedEnd &&
          currentComponent < components.length - 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              style={{ marginTop: "auto", paddingBottom: "10rem" }}
            >
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 2,
                  color:
                    mode === "dark"
                      ? theme.palette.golden.light
                      : theme.palette.primary.light,
                  backgroundColor:
                    mode === "dark"
                      ? "rgba(0,0,0,0.5)"
                      : "rgba(255,255,255,0.5)",
                  padding: "0.5rem 1.5rem",
                  borderRadius: "2rem",
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${colors.primary}66`,
                }}
              >
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <svg
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </motion.div>
                <Typography
                  variant="body2"
                  sx={{ letterSpacing: "0.1em", color: colors.textPrimary }}
                >
                  اسکرول کنید
                </Typography>
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                >
                  <svg
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 14l5-5 5 5z" />
                  </svg>
                </motion.div>
              </Box>
            </motion.div>
          )}

        {/* پیام پایان انیمیشن */}
        {isHeroVisible && hasReachedEnd && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ marginTop: "auto", paddingBottom: "10rem" }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 2,
                color: colors.primary,
                backgroundColor:
                  mode === "dark" ? "rgba(0,0,0,0.7)" : "rgba(255,255,255,0.7)",
                padding: "1rem 2rem",
                borderRadius: "2rem",
                backdropFilter: "blur(10px)",
                border: `2px solid ${colors.primary}`,
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                ✨ اکنون می‌توانید به پایین اسکرول کنید ✨
              </Typography>
            </Box>
          </motion.div>
        )}
      </Container>

      {/* ===== المان‌های ثابت (فقط وقتی hero در view است) ===== */}
      {isHeroVisible && (
        <>
          {/* نشانگر کامپوننت‌ها (دایره‌های سمت راست) */}
          <Box
            sx={{
              position: "fixed",
              top: "50%",
              right: "2rem",
              transform: "translateY(-50%)",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              zIndex: 10,
            }}
          >
            {components.map((_, index) => (
              <Box
                key={index}
                onClick={() => {
                  if (!sectionRef.current) return;
                  const targetTime = (index / components.length) * duration;
                  setCurrentTime(targetTime);
                  setCurrentComponent(index);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                sx={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  backgroundColor:
                    index <= currentComponent
                      ? colors.primary
                      : mode === "dark"
                      ? "rgba(255,255,255,0.2)"
                      : "rgba(0,0,0,0.2)",
                  transition: "all 0.3s ease",
                  transform:
                    index === currentComponent ? "scale(1.5)" : "scale(1)",
                  "&:hover": {
                    backgroundColor: colors.primary,
                    transform: "scale(1.3)",
                  },
                }}
              />
            ))}
          </Box>
        </>
      )}
    </Box>
  );
};

export default HeroSection;
