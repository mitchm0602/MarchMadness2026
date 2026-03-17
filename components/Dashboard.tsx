'use client';

import { useEffect, useMemo, useState } from 'react';
import { OddsRecord, Projection, TeamRecord } from '@/lib/types';

type MatchupResponse = {
  ok: boolean;
  projection: Projection | null;
  odds: OddsRecord | null;
  message?: string;
};

const formatDate = (value: string) => {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(value));
  } catch {
    return value;
  }
};

export default function Dashboard() {
  const [teams, setTeams] = useState<TeamRecord[]>([]);
  const [odds, setOdds] = useState<OddsRecord[]>([]);
  const [team1, setTeam1] = useState('Houston');
  const [team2, setTeam2] = useState("Saint Mary's");
  const [matchup, setMatchup] = useState<MatchupResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [teamRes, oddsRes] = await Promise.all([
          fetch('/api/team-data', { cache: 'no-store' }),
          fetch('/api/odds', { cache: 'no-store' }),
        ]);

        if (!teamRes.ok || !oddsRes.ok) {
          throw new Error('Unable to load seed data.');
        }

        const teamJson = await teamRes.json();
        const oddsJson = await oddsRes.json();
        setTeams(teamJson.data ?? []);
        setOdds(oddsJson.data ?? []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown loading error');
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  useEffect(() => {
    if (!team1 || !team2) return;
    const loadMatchup = async () => {
      const query = new URLSearchParams({ team1, team2 });
      const res = await fetch(`/api/matchup?${query.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as MatchupResponse;
      setMatchup(json);
    };
    void loadMatchup();
  }, [team1, team2]);

  const options = useMemo(() => teams.map((team) => team.team).sort((a, b) => a.localeCompare(b)), [teams]);

  return (
    <main>
      <section className="hero">
        <h1>NCAA Round 1 Model</h1>
        <p>
          Stable rebuild using local seed data and server-side route handlers. This removes the browser-side feed dependency that was causing the loading errors in production.
        </p>
      </section>

      {error ? (
        <section className="card">
          <span className="badge warn">Error</span>
          <p style={{ marginTop: 12 }}>{error}</p>
        </section>
      ) : null}

      <section className="grid">
        <div className="card span-4">
          <div className="label">Team data</div>
          <div className="kpi">{loading ? 'Loading...' : teams.length}</div>
          <div className="updated">Updated from local server route</div>
        </div>

        <div className="card span-4">
          <div className="label">Odds feed</div>
          <div className="kpi">{loading ? 'Loading...' : odds.length}</div>
          <div className="updated">Updated from local server route</div>
        </div>

        <div className="card span-4">
          <div className="label">Matchup loaded</div>
          <div className="kpi">{matchup?.odds ? 'Live line found' : 'No line found'}</div>
          <div className="updated">Projection still runs even without a line</div>
        </div>

        <div className="card span-12">
          <h2>Search two teams to compare</h2>
          <div className="form-row">
            <select value={team1} onChange={(event) => setTeam1(event.target.value)}>
              {options.map((option) => (
                <option key={`team1-${option}`} value={option}>{option}</option>
              ))}
            </select>

            <select value={team2} onChange={(event) => setTeam2(event.target.value)}>
              {options.map((option) => (
                <option key={`team2-${option}`} value={option}>{option}</option>
              ))}
            </select>

            <button type="button" onClick={() => { const first = team1; const second = team2; setTeam1(second); setTeam2(first); }}>
              Swap
            </button>
          </div>
        </div>

        <div className="card span-12">
          <h2>Model output</h2>
          {matchup?.projection ? (
            <div className="matchup-grid">
              <div className="metric-box"><div className="label">Projected spread</div><strong>{matchup.projection.favorite} -{matchup.projection.projectedSpread}</strong></div>
              <div className="metric-box"><div className="label">Projected total</div><strong>{matchup.projection.projectedTotal}</strong></div>
              <div className="metric-box"><div className="label">Projected score</div><strong>{matchup.projection.favorite} {matchup.projection.projectedScoreFavorite} - {matchup.projection.underdog} {matchup.projection.projectedScoreUnderdog}</strong></div>
              <div className="metric-box"><div className="label">Edge</div><strong>{matchup.projection.edgeSummary}</strong></div>
            </div>
          ) : <p>No matchup projection available.</p>}

          <div className="footer-note">Market line: {matchup?.odds?.spread ?? 'No line'} · Total: {matchup?.odds?.total ?? '—'} · Moneyline: {matchup?.odds?.moneyline ?? '—'}</div>
        </div>

        <div className="card span-12">
          <h2>Current games loaded</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Matchup</th><th>Line</th><th>Total</th><th>Moneyline</th><th>Game time</th></tr>
              </thead>
              <tbody>
                {odds.map((game) => (
                  <tr key={game.id}>
                    <td>{game.awayTeam} at {game.homeTeam}</td>
                    <td>{game.spread}</td>
                    <td>{game.total}</td>
                    <td>{game.moneyline}</td>
                    <td>{formatDate(game.gameTime)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
