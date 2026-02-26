import { Box, Card, Grid, Typography } from "@mui/material";
import data from "../../assets/data.json";
import { Metadata, ResolvingMetadata } from "next";
type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
export default async function page({ params, searchParams }: Props) {
  const { id } = await params;
  const { name } = await searchParams;
  const datail = getMythDetail(Number(id));
  return (
    <Box className="mt-20 p-10">
      <Grid container spacing={2} justifyContent="center" alignItems="center">
        <Grid size={{ xs: 12, md: 6 }}>
          <Card className="flex flex-col justify-center items-center gap-2">
            <Box component="img" src={datail?.image} className="w-full" />
            <Typography className="p-2">{`${id}- ${name}`}</Typography>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export const getMythDetail = (id: number) => {
  return data.find((myth) => myth.id === id);
};
export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { id } = await params;
  const { name } = await searchParams;
  return {
    title: name as string,
  };
}
