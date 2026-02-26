import { Box, Container, Typography } from "@mui/material";
import HeroSection from "./components/ScrollVideoPlayer";
import PoetryShowcase from "./components/PoetryShowcase";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <PoetryShowcase />
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "background.default",
          color: "text.primary",
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h2"
            align="center"
            color="golden.main"
            gutterBottom
          >
            ادامه سایت
          </Typography>
          <Typography variant="body1" align="center">
            لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ...
          </Typography>
        </Container>
      </Box>
    </main>
  );
}
