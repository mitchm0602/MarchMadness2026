export async function GET() {
  try {
    const res = await fetch(
      "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/teams"
    );

    const data = await res.json();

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
