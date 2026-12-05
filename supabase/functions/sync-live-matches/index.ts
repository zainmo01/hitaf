import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

Deno.serve(async () => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
  )

  const apiKey = Deno.env.get('API_FOOTBALL_KEY') ?? ''
  const res = await fetch('https://v3.football.api-sports.io/fixtures?live=all', {
    headers: { 'x-apisports-key': apiKey }
  })
  const json = await res.json()

  for (const item of json.response ?? []) {
    await supabase.from('matches').upsert({
      id: String(item.fixture.id),
      league: item.league.name,
      stadium: item.fixture.venue?.name ?? '',
      status: item.fixture.status.short === 'FT' ? 'FT' : 'LIVE',
      minute: item.fixture.status.elapsed ?? 0,
      home_name: item.teams.home.name,
      home_short: item.teams.home.name.slice(0, 3).toUpperCase(),
      home_score: item.goals.home ?? 0,
      away_name: item.teams.away.name,
      away_short: item.teams.away.name.slice(0, 3).toUpperCase(),
      away_score: item.goals.away ?? 0,
      updated_at: new Date().toISOString()
    })
  }

  return new Response(JSON.stringify({ synced: true }), {
    headers: { 'Content-Type': 'application/json' }
  })
})
