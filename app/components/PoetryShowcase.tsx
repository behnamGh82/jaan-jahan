// components/PoetryShowcase.tsx
"use client";

import React, { useRef } from "react";
import { Box, Container, Typography } from "@mui/material";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  Variants,
} from "framer-motion";
import { useTheme } from "@mui/material/styles";

const POEMS = [
  {
    poet: "فردوسی",
    lines: ["چو ایران نباشد تن من مباد", "بدین بوم و بر زنده یک تن مباد"],
  },
  {
    poet: "حافظ",
    lines: [
      "اگر آن ترک شیرازی به دست آرد دل ما را",
      "به خال هندویش بخشم سمرقند و بخارا را",
    ],
  },
  {
    poet: "مولوی",
    lines: ["بشنو از نی چون حکایت می‌کند", "از جدایی‌ها شکایت می‌کند"],
  },
];

const PoetryShowcase: React.FC = () => {
  const theme = useTheme();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <Box
      ref={sectionRef}
      sx={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        overflow: "hidden",
        backgroundColor: theme.palette.background.default,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* لایه‌های پس‌زمینه با پارالاکس */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: 0,
        }}
      >
        <motion.div style={{ y: y1, position: "absolute", inset: 0 }}>
          <Box
            sx={{
              width: "100%",
              height: "100%",
              backgroundImage: `url('/s2.png')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.2,
              filter: "sepia(30%) brightness(0.7)",
            }}
          />
        </motion.div>
        <motion.div style={{ y: y2, position: "absolute", inset: 0 }}>
          <Box
            sx={{
              width: "100%",
              height: "100%",
              backgroundImage: `url('/images/persian-pattern.png')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.1,
              mixBlendMode: "overlay",
            }}
          />
        </motion.div>
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(
              45deg,
              ${theme.palette.primary.dark}aa 0%,
              ${theme.palette.primary.main}88 50%,
              ${theme.palette.secondary.main}66 100%
            )`,
            zIndex: 1,
          }}
        />
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          py: 8,
        }}
      >
        {/* عنوان */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          style={{ width: "100%", textAlign: "center", marginBottom: 48 }}
        >
          <Typography
            variant="h3"
            sx={{
              fontFamily: '"Mirza", serif',
              color: theme.palette.golden.main,
              position: "relative",
              display: "inline-block",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: -10,
                left: "50%",
                transform: "translateX(-50%)",
                width: 80,
                height: 2,
                background: `linear-gradient(90deg, 
                  ${theme.palette.golden.main}, 
                  ${theme.palette.turquoise.main})`,
              },
            }}
          >
            درآمدی بر دنیای اسرار
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{
              mt: 2,
              color: theme.palette.text.secondary,
              letterSpacing: "0.1em",
            }}
          >
            جرعه‌ای از جام بی‌پایان سخن پارسی
          </Typography>
        </motion.div>

        {/* کارت‌های شعر */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
            gap: 4,
            width: "100%",
          }}
        >
          {POEMS.map((poem, index) => (
            <PoetryCard
              key={index}
              poet={poem.poet}
              lines={poem.lines}
              index={index}
              isInView={isInView}
              theme={theme}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
};

// کامپوننت کارت شعر
interface PoetryCardProps {
  poet: string;
  lines: string[];
  index: number;
  isInView: boolean;
  theme: any;
}

const PoetryCard: React.FC<PoetryCardProps> = ({
  poet,
  lines,
  index,
  isInView,
  theme,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      style={{ width: "100%", height: "100%" }}
    >
      <Box
        sx={{
          background: `linear-gradient(135deg, 
            rgba(10, 36, 114, 0.7) 0%, 
            rgba(10, 16, 40, 0.9) 100%)`,
          backdropFilter: "blur(10px)",
          border: `1px solid ${theme.palette.golden.main}33`,
          borderRadius: 4,
          padding: 4,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          boxShadow: `0 10px 30px ${theme.palette.primary.main}33`,
          transition: "all 0.3s ease",
          "&:hover": {
            borderColor: theme.palette.golden.main,
            boxShadow: `0 10px 40px ${theme.palette.golden.main}33`,
          },
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontFamily: '"Mirza", serif',
            color: theme.palette.golden.main,
            mb: 3,
            borderBottom: `2px solid ${theme.palette.turquoise.main}`,
            pb: 1,
          }}
        >
          {poet}
        </Typography>
        <Box sx={{ width: "100%" }}>
          {lines.map((line, lineIndex) => (
            <CalligraphyLine
              key={lineIndex}
              text={line}
              delay={index * 0.2 + lineIndex * 0.3}
              isInView={isInView}
              theme={theme}
            />
          ))}
        </Box>
      </Box>
    </motion.div>
  );
};

// کامپوننت انیمیشن کالیگرافی با تایپ‌دهی اصلاح‌شده
const CalligraphyLine: React.FC<{
  text: string;
  delay: number;
  isInView: boolean;
  theme: any;
}> = ({ text, delay, isInView, theme }) => {
  const characters = text.split("");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: delay,
      },
    },
  };

  const characterVariants: Variants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring" as const, // ✅ تایپ صحیح
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        marginBottom: 16,
        direction: "rtl",
      }}
    >
      {characters.map((char, idx) => (
        <motion.span
          key={idx}
          variants={characterVariants}
          style={{
            fontSize: "1.1rem",
            lineHeight: 1.8,
            color: theme.palette.text.primary,
            fontFamily: '"Vazir", sans-serif',
            textShadow: `0 0 8px ${theme.palette.golden.main}22`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default PoetryShowcase;
