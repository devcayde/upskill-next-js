export default async function Docs({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  if (slug?.length > 1) {
    return (
      <div>
        Viewing docs for feature {slug[0]} and concept {slug[1]}
      </div>
    );
  } else {
    return <div>Viewing docs for feature {slug[0]}</div>;
  }
  return <div>Docs home page</div>;
}
