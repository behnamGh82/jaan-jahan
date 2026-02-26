import { Box, Card, Grid, Typography } from "@mui/material";
import Link from "next/link";

const mythology = [
  {
    id: 1,
    image: "/img1.png",
    name: "اهورا مزدا",
  },
  {
    id: 2,
    image: "/img2.webp",
    name: "سیمرغ",
  },
  {
    id: 3,
    image: "/img3.webp",
    name: "رستم",
  },
];
export default function page() {
  return (
    <Box className="mt-20 p-10">
      <Grid container spacing={2}>
        {mythology.map((myth) => (
          <Grid key={myth.id} size={{ xs: 6, md: 2 }}>
            <Link
              href={`/mythology/${myth.id}?name=${myth.name}&image=${myth.image}`}
            >
              <Card className="flex flex-col justify-center items-center gap-2">
                <Box component="img" src={myth.image} className="w-full" />
                <Typography className="p-2">{myth.name}</Typography>
              </Card>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
