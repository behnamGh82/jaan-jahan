export default async function CarDetails({
  params,
  searchParams,
}: {
  params: Promise<{ carId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { carId } = await params;
  const name = (await searchParams).name;
  return (
    <div>
      CarDetails:{carId}
      {name}
    </div>
  );
}
