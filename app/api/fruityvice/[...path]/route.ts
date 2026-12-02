export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const resource = path.map(encodeURIComponent).join("/");
  try {
    const response = await fetch(`https://www.fruityvice.com/api/${resource}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });

    return new Response(await response.text(), {
      status: response.status,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    return Response.json({ message: "Fruityvice is currently unavailable." }, { status: 502 });
  }
}
