import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

// تحويل حالة المباراة من API-Football إلى الصيغة المستخدمة في هتاف
function mapStatus(shortStatus: string): string {
  const liveStatuses = ['1H', 'HT', '2H', 'ET', 'BT', 'P', 'LIVE']
  const finishedStatuses = ['FT', 'AET', 'PEN']
  if (liveStatuses.includes(shortStatus)) return 'LIVE'
  if (finishedStatuses.includes(shortStatus)) return 'FT'
  return 'UPCOMING'
}

// توليد ألوان طقم افتراضية متناسقة لكل فريق بناءً على رقمه
function buildDefaultKit(teamId: number, isHome: boolean) {
  const palette = [
    { shirt: '#D00000', trim: '#FFFFFF', shorts: '#FFFFFF', socks: '#D00000' },
    { shirt: '#1D4ED8', trim: '#FFFFFF', shorts: '#1D4ED8', socks: '#1D4ED8' },
    { shirt: '#FFFFFF', trim: '#1C2430', shorts: '#1C2430', socks: '#FFFFFF' },
    { shirt: '#15803D', trim: '#FFFFFF', shorts: '#FFFFFF', socks: '#15803D' },
    { shirt: '#F59E0B', trim: '#1C2430', shorts: '#1C2430', socks: '#F59E0B' },
    { shirt: '#7E22CE', trim: '#FFFFFF', shorts: '#7E22CE', socks: '#7E22CE' },
  ]
  const pick = palette[teamId % palette.length]
  return {
    label: isHome ? 'الطقم الأساسي' : 'الطقم الاحتياطي',
    shirt: pick.shirt,
    trim: pick.trim,
    shorts: pick.shorts,
    socks: pick.socks,
    gk: isHome ? '#10B981' : '#F97316',
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
    const apiFootballKey = Deno.env.get('API_FOOTBALL_KEY')

    if (!supabaseUrl || !serviceRoleKey || !apiFootballKey) {
      throw new Error('Missing required environment variables (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, or API_FOOTBALL_KEY)')
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey)

    // سحب كل مباريات اليوم بتوقيت القاهرة (طلب واحد فقط يحضر المباشر والقادم والمنتهي)
    const today = new Date().toISOString().split('T')[0]
    const apiUrl = `https://v3.football.api-sports.io/fixtures?date=${today}&timezone=Africa/Cairo`

    const response = await fetch(apiUrl, {
      headers: { 'x-apisports-key': apiFootballKey },
    })

    if (!response.ok) {
      throw new Error(`API-Football error: ${response.status} ${response.statusText}`)
    }

    const json = await response.json()
    const fixtures = json.response ?? []

    // تجهيز الصفوف للحفظ دفعة واحدة (Batch Upsert)
    const rows = fixtures.map((item: any) => {
      const kickoffTime = item.fixture.date
        ? new Date(item.fixture.date).toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            timeZone: 'Africa/Cairo',
          })
        : '00:00'

      return {
        id: String(item.fixture.id),
        league: item.league?.name ?? 'بطولة',
        stadium: item.fixture?.venue?.name ?? '',
        status: mapStatus(item.fixture?.status?.short ?? 'NS'),
        minute: item.fixture?.status?.elapsed ?? 0,
        kickoff: kickoffTime,
        home_name: item.teams?.home?.name ?? 'Home',
        home_short: (item.teams?.home?.name ?? 'HOM').slice(0, 3).toUpperCase(),
        home_score: item.goals?.home ?? 0,
        home_kit: buildDefaultKit(item.teams?.home?.id ?? 1, true),
        away_name: item.teams?.away?.name ?? 'Away',
        away_short: (item.teams?.away?.name ?? 'AWY').slice(0, 3).toUpperCase(),
        away_score: item.goals?.away ?? 0,
        away_kit: buildDefaultKit(item.teams?.away?.id ?? 2, false),
        updated_at: new Date().toISOString(),
      }
    })

    if (rows.length > 0) {
      const { error } = await supabase
        .from('matches')
        .upsert(rows, { onConflict: 'id' })

      if (error) throw error
    }

    return new Response(
      JSON.stringify({
        success: true,
        date: today,
        synced_matches: rows.length,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (err: any) {
    return new Response(
      JSON.stringify({ success: false, error: err.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})