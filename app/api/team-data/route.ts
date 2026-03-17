export async function GET() {
  try {
  const res = await fetch("/api/team-data");
const teams = await res.json();

    const teams = data.sports[0].leagues[0].teams.map((t) => ({
      name: t.team.displayName,
      id: t.team.id,
      abbreviation: t.team.abbreviation
    }));

    return Response.json(teams);
  } catch (error) {
    return Response.json({ error: "Failed to load teams" }, { status: 500 });
  }
}
