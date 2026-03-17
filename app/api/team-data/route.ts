type EspnTeamEntry = {
  team: {
    displayName: string;
    id: string;
    abbreviation: string;
  };
};

type EspnTeamsResponse = {
  sports?: Array<{
    leagues?: Array<{
      teams?: EspnTeamEntry[];
    }>;
  }>;
};

export async function GET() {
  try {
    const res = await fetch(
      "https://site.api.espn.com/apis/site/v2/sports/basketball/mens-college-basketball/teams",
      { cache: "no-store" }
    );

    if (!res.ok) {
      return Response.json(
        { error: "Failed to load teams from ESPN" },
        { status: 500 }
      );
    }

    const data: EspnTeamsResponse = await res.json();

    const rawTeams = data.sports?.[0]?.leagues?.[0]?.teams ?? [];

    const teams = rawTeams.map((t: EspnTeamEntry) => ({
      name: t.team.displayName,
      id: t.team.id,
      abbreviation: t.team.abbreviation,
    }));

    return Response.json(teams);
  } catch (error) {
    return Response.json({ error: "Failed to load teams" }, { status: 500 });
  }
}
