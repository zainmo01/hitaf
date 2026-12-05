import React, { useState, useEffect, useMemo } from 'react';
import {
  Trophy,
  Users,
  Calendar,
  Share2,
  Check,
  Sparkles,
  Shirt,
  Radio,
  ShieldCheck,
  ChevronLeft,
  Flame,
  UserCheck
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const INITIAL_MATCHES = [
  {
    id: 'm1',
    league: 'الدوري الإسباني',
    stadium: 'سانتياغو برنابيو',
    status: 'LIVE',
    minute: 74,
    kickoff: '22:00',
    home: {
      name: 'ريال مدريد',
      short: 'RMA',
      score: 2,
      formation: '4-3-3',
      kit: { label: 'الطقم الأساسي الأبيض', shirt: '#FFFFFF', trim: '#D4AF37', shorts: '#FFFFFF', socks: '#FFFFFF', gk: '#10B981' },
      players: [
        { num: 1, name: 'كورتوا', rating: 7.4, x: 50, y: 90, isGk: true },
        { num: 2, name: 'كارفاخال', rating: 7.6, x: 84, y: 74 },
        { num: 3, name: 'ميليتاو', rating: 7.2, x: 62, y: 77 },
        { num: 22, name: 'روديجر', rating: 7.5, x: 38, y: 77 },
        { num: 23, name: 'ميندي', rating: 7.1, x: 16, y: 74 },
        { num: 8, name: 'فالفيردي', rating: 8.1, x: 74, y: 58 },
        { num: 14, name: 'تشواميني', rating: 7.3, x: 50, y: 61 },
        { num: 5, name: 'بيلينجهام', rating: 8.7, x: 26, y: 58 },
        { num: 11, name: 'رودريغو', rating: 7.8, x: 80, y: 42 },
        { num: 9, name: 'مبابي', rating: 8.5, x: 50, y: 39 },
        { num: 7, name: 'فينيسيوس', rating: 8.9, x: 20, y: 42 }
      ]
    },
    away: {
      name: 'برشلونة',
      short: 'FCB',
      score: 2,
      formation: '4-2-3-1',
      kit: { label: 'الطقم الأساسي بلوغرانا', shirt: '#A50044', trim: '#004D98', shorts: '#004D98', socks: '#A50044', gk: '#F59E0B' },
      players: [
        { num: 13, name: 'بينيا', rating: 7.0, x: 50, y: 8, isGk: true },
        { num: 23, name: 'كوندي', rating: 7.4, x: 16, y: 22 },
        { num: 2, name: 'كوبارسي', rating: 7.6, x: 38, y: 19 },
        { num: 5, name: 'مارتينيز', rating: 7.3, x: 62, y: 19 },
        { num: 3, name: 'بالدي', rating: 7.5, x: 84, y: 22 },
        { num: 8, name: 'بيدري', rating: 8.3, x: 36, y: 33 },
        { num: 17, name: 'كاسادو', rating: 7.7, x: 64, y: 33 },
        { num: 19, name: 'يامال', rating: 8.8, x: 18, y: 45 },
        { num: 20, name: 'أولمو', rating: 7.9, x: 50, y: 44 },
        { num: 11, name: 'رافينيا', rating: 8.6, x: 82, y: 45 },
        { num: 9, name: 'ليفاندوفسكي', rating: 8.2, x: 50, y: 53 }
      ]
    }
  }
];

const formatDbMatch = (dm) => ({
  id: dm.id,
  league: dm.league || 'بطولة',
  stadium: dm.stadium || 'ملعب المباراة',
  status: dm.status || 'UPCOMING',
  minute: dm.minute || 0,
  kickoff: dm.kickoff || '00:00',
  home: {
    name: dm.home_name,
    short: dm.home_short || dm.home_name?.slice(0, 3).toUpperCase(),
    score: dm.home_score ?? 0,
    formation: '4-3-3',
    kit: dm.home_kit?.shirt
      ? dm.home_kit
      : { label: 'الطقم الأساسي', shirt: '#D00000', trim: '#FFFFFF', shorts: '#FFFFFF', socks: '#D00000', gk: '#10B981' },
    players: []
  },
  away: {
    name: dm.away_name,
    short: dm.away_short || dm.away_name?.slice(0, 3).toUpperCase(),
    score: dm.away_score ?? 0,
    formation: '4-2-3-1',
    kit: dm.away_kit?.shirt
      ? dm.away_kit
      : { label: 'الطقم الاحتياطي', shirt: '#1D4ED8', trim: '#FFFFFF', shorts: '#1D4ED8', socks: '#1D4ED8', gk: '#F97316' },
    players: []
  }
});

const JerseyIcon = ({ shirt, trim, shorts, socks, number, size = 'md' }) => {
  const isSmall = size === 'sm';
  const dim = isSmall ? 'w-7 h-7' : 'w-11 h-12';
  return (
    <svg viewBox="0 0 64 72" className={`${dim} drop-shadow-sm select-none`}>
      <path d="M18 8 L26 4 H38 L46 8 L58 18 L51 27 L44 22 V44 H20 V22 L13 27 L6 18 Z" fill={shirt} stroke={trim} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="21" y="26" width="22" height="5" fill={trim} opacity="0.85" />
      {number && (
        <text x="32" y="23" textAnchor="middle" fontSize="11" fontWeight="700" fill={shirt === '#FFFFFF' ? '#1C2430' : '#FFFFFF'}>
          {number}
        </text>
      )}
      {!isSmall && (
        <>
          <path d="M21 46 H43 L45 58 H34 L32 52 L30 58 H19 Z" fill={shorts} stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="22" y="60" width="6" height="9" rx="2" fill={socks} stroke="#CBD5E1" strokeWidth="1" />
          <rect x="36" y="60" width="6" height="9" rx="2" fill={socks} stroke="#CBD5E1" strokeWidth="1" />
        </>
      )}
    </svg>
  );
};

export default function App() {
  const roomCode = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return (params.get('room') || 'HITAF-2026').toUpperCase();
  }, []);

  const [playerName, setPlayerName] = useState(() => localStorage.getItem('hitaf_player_name') || '');
  const [nameInput, setNameInput] = useState('');
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [selectedMatchId, setSelectedMatchId] = useState('m1');
  const [activeTab, setActiveTab] = useState('schedule');
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [allPredictions, setAllPredictions] = useState([]);

  const activeMatch = matches.find((m) => m.id === selectedMatchId) || matches[0];

  const myPredRow = allPredictions.find(
    (p) => p.match_id === activeMatch.id && p.player_name === playerName
  );
  const currentPred = myPredRow
    ? { home: myPredRow.home_pred, away: myPredRow.away_pred }
    : { home: 0, away: 0 };

  // جلب كل المباريات الحقيقية والتوقعات والاشتراك في البث اللحظي
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const loadData = async () => {
      const [{ data: dbMatches }, { data: dbPreds }] = await Promise.all([
        supabase.from('matches').select('*').order('status', { ascending: true }),
        supabase.from('predictions').select('*').eq('room_code', roomCode)
      ]);

      if (dbMatches?.length) {
        const realMatches = dbMatches.filter((m) => !['m1', 'm2', 'm3'].includes(m.id));
        const sourceList = realMatches.length > 0 ? realMatches : dbMatches;
        const formatted = sourceList.map(formatDbMatch);
        setMatches(formatted);
        setSelectedMatchId((prev) =>
          formatted.some((item) => item.id === prev) ? prev : formatted[0].id
        );
      }
      if (dbPreds) setAllPredictions(dbPreds);
    };

    loadData();

    const channel = supabase
      .channel(`hitaf-room-${roomCode}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'matches' }, () => {
        loadData();
      })
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'predictions', filter: `room_code=eq.${roomCode}` },
        () => {
          supabase
            .from('predictions')
            .select('*')
            .eq('room_code', roomCode)
            .then(({ data }) => {
              if (data) setAllPredictions(data);
            });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [roomCode]);

  const handleSaveName = (e) => {
    e.preventDefault();
    const clean = nameInput.trim();
    if (!clean) return;
    localStorage.setItem('hitaf_player_name', clean);
    setPlayerName(clean);
  };

  const updatePrediction = async (side, delta) => {
    if (!playerName) {
      setActiveTab('predictions');
      return;
    }

    const nextHome = side === 'home' ? Math.max(0, Math.min(15, currentPred.home + delta)) : currentPred.home;
    const nextAway = side === 'away' ? Math.max(0, Math.min(15, currentPred.away + delta)) : currentPred.away;

    setAllPredictions((prev) => {
      const others = prev.filter((p) => !(p.match_id === activeMatch.id && p.player_name === playerName));
      return [
        ...others,
        {
          room_code: roomCode,
          match_id: activeMatch.id,
          player_name: playerName,
          home_pred: nextHome,
          away_pred: nextAway
        }
      ];
    });

    if (isSupabaseConfigured && supabase) {
      setSaving(true);
      await supabase.from('predictions').upsert(
        {
          room_code: roomCode,
          match_id: activeMatch.id,
          player_name: playerName,
          home_pred: nextHome,
          away_pred: nextAway
        },
        { onConflict: 'room_code,match_id,player_name' }
      );
      setSaving(false);
    }
  };

  const handleGoalSimulation = async () => {
    const scoreHome = Math.random() > 0.45;
    const nextMinute = activeMatch.minute === 0 ? 12 : Math.min(90, activeMatch.minute + 3);
    const nextHomeScore = scoreHome ? activeMatch.home.score + 1 : activeMatch.home.score;
    const nextAwayScore = !scoreHome ? activeMatch.away.score + 1 : activeMatch.away.score;

    setMatches((prev) =>
      prev.map((m) =>
        m.id === activeMatch.id
          ? { ...m, status: 'LIVE', minute: nextMinute, home: { ...m.home, score: nextHomeScore }, away: { ...m.away, score: nextAwayScore } }
          : m
      )
    );

    if (isSupabaseConfigured && supabase) {
      await supabase
        .from('matches')
        .update({ status: 'LIVE', minute: nextMinute, home_score: nextHomeScore, away_score: nextAwayScore })
        .eq('id', activeMatch.id);
    }
  };

  const copyInviteLink = () => {
    const link = `${window.location.origin}/?room=${roomCode}`;
    navigator.clipboard?.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const leaderboard = useMemo(() => {
    const playersMap = {};
    allPredictions.forEach((p) => {
      if (!playersMap[p.player_name]) {
        playersMap[p.player_name] = { name: p.player_name, points: 0, count: 0 };
      }
      playersMap[p.player_name].count += 1;
      const m = matches.find((item) => item.id === p.match_id);
      if (!m) return;
      if (p.home_pred === m.home.score && p.away_pred === m.away.score) {
        playersMap[p.player_name].points += 5;
      } else if (Math.sign(p.home_pred - p.away_pred) === Math.sign(m.home.score - m.away.score)) {
        playersMap[p.player_name].points += 2;
      }
    });
    return Object.values(playersMap).sort((a, b) => b.points - a.points);
  }, [allPredictions, matches]);

  const hasLineups = activeMatch.home.players.length > 0 && activeMatch.away.players.length > 0;

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F4EE] text-[#1C2430] pb-24 md:pb-12">
      {/* Header */}
      <header className="sticky top-3 z-40 px-4">
        <div className="max-w-4xl mx-auto h-14 bg-white/90 backdrop-blur-md border border-[#E6E0D4] rounded-full px-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2.5 pr-1">
            <div className="w-9 h-9 rounded-full bg-[#1C2430] text-[#E3F553] flex items-center justify-center">
              <Radio className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-sm tracking-tight block">هتاف | Hitaf</span>
              <span className="text-[10px] text-slate-500 hidden sm:block">غرفة {roomCode}</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center bg-[#F2EFE8] p-1 rounded-full">
            {[
              { id: 'schedule', label: `جدول المباريات (${matches.length})` },
              { id: 'match', label: 'المباراة والتشكيل' },
              { id: 'predictions', label: 'توقعات الشلة' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id ? 'bg-[#1C2430] text-white shadow-sm' : 'text-slate-600 hover:text-[#1C2430]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <button
            onClick={copyInviteLink}
            className="h-9 px-3.5 rounded-full bg-[#E3F553] hover:bg-[#d8eb42] text-[#1C2430] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-transform active:scale-95"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'تم النسخ' : 'دعوة الشلة'}</span>
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-5 space-y-5">
        {/* Hero Scoreboard */}
        <section className="bg-gradient-to-br from-[#6C829D] to-[#566B85] text-white rounded-3xl p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3F553] text-[#1C2430] text-[11px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1C2430] animate-ping" />
                {activeMatch.status === 'LIVE'
                  ? `مباشر • ${activeMatch.minute}'`
                  : activeMatch.status === 'FT'
                  ? 'انتهت'
                  : `اليوم • ${activeMatch.kickoff}`}
              </span>
              <span className="text-xs text-white/85 bg-white/10 px-3 py-1 rounded-full">
                {activeMatch.league} • {activeMatch.stadium}
              </span>
            </div>

            <button
              onClick={handleGoalSimulation}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 text-xs font-medium transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E3F553]" />
              <span>محاكاة هدف</span>
            </button>
          </div>

          <div className="grid grid-cols-3 items-center text-center py-2">
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center font-bold text-sm border border-white/20">
                {activeMatch.home.short}
              </div>
              <div>
                <h2 className="font-bold text-sm sm:text-base">{activeMatch.home.name}</h2>
                <span className="text-[11px] text-white/75">{activeMatch.home.formation}</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="px-5 py-2.5 rounded-2xl bg-[#1C2430] text-white font-bold text-2xl sm:text-3xl tracking-wider shadow-inner">
                {activeMatch.home.score} : {activeMatch.away.score}
              </div>
              <span className="text-[11px] text-white/80">
                توقعك: {currentPred.home} - {currentPred.away}
              </span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center font-bold text-sm border border-white/20">
                {activeMatch.away.short}
              </div>
              <div>
                <h2 className="font-bold text-sm sm:text-base">{activeMatch.away.name}</h2>
                <span className="text-[11px] text-white/75">{activeMatch.away.formation}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 bg-[#E3F553] text-[#1C2430] rounded-2xl p-3 flex items-center justify-between gap-3">
            <span className="text-xs font-bold whitespace-nowrap">
              {isSupabaseConfigured
                ? saving
                  ? 'جاري حفظ التوقع...'
                  : 'متصل بـ Supabase Live'
                : 'وضع المعاينة الحية'}
            </span>
            <div className="flex items-center gap-1 flex-1 max-w-[180px]">
              {[...Array(10)].map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2 flex-1 rounded-full ${
                    idx < Math.max(2, Math.round((activeMatch.minute || 20) / 9))
                      ? 'bg-[#1C2430]'
                      : 'bg-[#1C2430]/20'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs font-bold">
              {activeMatch.status === 'LIVE'
                ? `${Math.min(100, Math.round((activeMatch.minute / 90) * 100))}%`
                : activeMatch.status === 'FT'
                ? '100%'
                : 'قريباً'}
            </span>
          </div>
        </section>

        {/* TAB 1: MATCH & UNIFORM KITS + PITCH */}
        {activeTab === 'match' && (
          <div className="space-y-5 animate-panel">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[activeMatch.home, activeMatch.away].map((team, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#E6E0D4] rounded-3xl p-4 flex items-center justify-between"
                >
                  <div>
                    <div className="inline-flex items-center gap-1 text-[11px] text-slate-500 mb-1">
                      <Shirt className="w-3.5 h-3.5" />
                      <span>زي المباراة الرسمي</span>
                    </div>
                    <h3 className="font-bold text-sm text-[#1C2430]">{team.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{team.kit.label}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-[#F7F4EE] px-3 py-2 rounded-2xl">
                    <div className="text-center">
                      <JerseyIcon shirt={team.kit.gk} trim="#FFFFFF" shorts={team.kit.gk} socks={team.kit.gk} number="1" />
                      <span className="text-[9px] text-slate-500 block mt-0.5">الحارس</span>
                    </div>
                    <div className="text-center">
                      <JerseyIcon shirt={team.kit.shirt} trim={team.kit.trim} shorts={team.kit.shorts} socks={team.kit.socks} number="10" />
                      <span className="text-[9px] text-slate-500 block mt-0.5">اللاعبون</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#E6E0D4] rounded-3xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm">التشكيل الرسمي بالأطقم الموحدة</h3>
                {selectedPlayer ? (
                  <span className="text-xs bg-[#1C2430] text-[#E3F553] px-3 py-1 rounded-full font-semibold">
                    #{selectedPlayer.num} {selectedPlayer.name} • تقييم {selectedPlayer.rating}
                  </span>
                ) : (
                  <span className="text-xs text-slate-500">
                    {hasLineups ? 'اضغط على أي لاعب لعرض تقييمه' : 'يتم إعلان التشكيل قبل المباراة بساعة'}
                  </span>
                )}
              </div>

              {hasLineups ? (
                <div className="relative w-full h-[520px] sm:h-[580px] rounded-2xl bg-gradient-to-b from-[#2E6F40] via-[#347B47] to-[#2E6F40] overflow-hidden border border-emerald-900/20">
                  <div className="absolute inset-3 border-2 border-white/30 rounded-xl pointer-events-none" />
                  <div className="absolute top-1/2 left-3 right-3 h-0.5 bg-white/30 pointer-events-none" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-2 border-white/30 pointer-events-none" />
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-40 h-16 border-2 border-t-0 border-white/30 pointer-events-none" />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-40 h-16 border-2 border-b-0 border-white/30 pointer-events-none" />

                  {activeMatch.away.players.map((p) => (
                    <button
                      key={`away-${p.num}`}
                      onClick={() => setSelectedPlayer({ ...p, team: activeMatch.away.name })}
                      style={{ left: `${p.x}%`, top: `${p.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform hover:scale-110 focus:outline-none"
                    >
                      <JerseyIcon size="sm" shirt={p.isGk ? activeMatch.away.kit.gk : activeMatch.away.kit.shirt} trim={activeMatch.away.kit.trim} number={p.num} />
                      <span className="mt-0.5 px-1.5 py-0.5 rounded bg-[#1C2430]/85 text-white text-[10px] font-medium whitespace-nowrap">
                        {p.name}
                      </span>
                    </button>
                  ))}

                  {activeMatch.home.players.map((p) => (
                    <button
                      key={`home-${p.num}`}
                      onClick={() => setSelectedPlayer({ ...p, team: activeMatch.home.name })}
                      style={{ left: `${p.x}%`, top: `${p.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform hover:scale-110 focus:outline-none"
                    >
                      <JerseyIcon size="sm" shirt={p.isGk ? activeMatch.home.kit.gk : activeMatch.home.kit.shirt} trim={activeMatch.home.kit.trim} number={p.num} />
                      <span className="mt-0.5 px-1.5 py-0.5 rounded bg-white/95 text-[#1C2430] text-[10px] font-bold whitespace-nowrap shadow-sm">
                        {p.name}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="h-44 rounded-2xl bg-[#F7F4EE] flex flex-col items-center justify-center text-center px-4 gap-2">
                  <ShieldCheck className="w-7 h-7 text-slate-400" />
                  <p className="text-xs font-semibold text-slate-600">
                    التشكيل التفصيلي غير متاح حالياً لهذه المباراة
                  </p>
                  <button
                    onClick={() => setActiveTab('predictions')}
                    className="mt-1 px-4 py-1.5 rounded-full bg-[#1C2430] text-[#E3F553] text-xs font-bold"
                  >
                    سجّل توقعك للمباراة الآن
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: FRIENDS PREDICTIONS & LIVE LEADERBOARD */}
        {activeTab === 'predictions' && (
          <div className="space-y-5 animate-panel">
            {!playerName ? (
              <form onSubmit={handleSaveName} className="bg-white border border-[#E6E0D4] rounded-3xl p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#1C2430]" />
                  <h3 className="font-bold text-sm">اكتب اسمك للانضمام لغرفة {roomCode}</h3>
                </div>
                <p className="text-xs text-slate-500">هيظهر اسمك وتوقعاتك لكل أصحابك في الغرفة بشكل لحظي.</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="مثال: مصطفى"
                    className="flex-1 bg-[#F7F4EE] border border-[#E6E0D4] rounded-full px-4 py-2 text-sm focus:outline-none focus:border-[#1C2430]"
                    required
                  />
                  <button type="submit" className="px-5 py-2 rounded-full bg-[#1C2430] text-[#E3F553] text-xs font-bold">
                    دخول
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-white border border-[#E6E0D4] rounded-3xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-sm">
                      توقعك يا {playerName} لـ {activeMatch.home.name} × {activeMatch.away.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">النتيجة الصحيحة = 5 نقاط • الفائز الصحيح = نقطتان</p>
                  </div>
                  <button
                    onClick={() => {
                      localStorage.removeItem('hitaf_player_name');
                      setPlayerName('');
                    }}
                    className="text-[11px] text-slate-500 underline"
                  >
                    تغيير الاسم
                  </button>
                </div>

                <div className="grid grid-cols-3 items-center gap-3 bg-[#F7F4EE] p-4 rounded-2xl">
                  <div className="text-center space-y-2">
                    <span className="font-bold text-xs block">{activeMatch.home.name}</span>
                    <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-[#E6E0D4]">
                      <button onClick={() => updatePrediction('home', -1)} className="w-6 h-6 rounded-full bg-[#F7F4EE] font-bold text-sm">
                        -
                      </button>
                      <span className="font-bold text-base w-5 text-center">{currentPred.home}</span>
                      <button onClick={() => updatePrediction('home', 1)} className="w-6 h-6 rounded-full bg-[#1C2430] text-white font-bold text-sm">
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-center text-xs font-bold text-slate-400">VS</div>

                  <div className="text-center space-y-2">
                    <span className="font-bold text-xs block">{activeMatch.away.name}</span>
                    <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-[#E6E0D4]">
                      <button onClick={() => updatePrediction('away', -1)} className="w-6 h-6 rounded-full bg-[#F7F4EE] font-bold text-sm">
                        -
                      </button>
                      <span className="font-bold text-base w-5 text-center">{currentPred.away}</span>
                      <button onClick={() => updatePrediction('away', 1)} className="w-6 h-6 rounded-full bg-[#1C2430] text-white font-bold text-sm">
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white border border-[#E6E0D4] rounded-3xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <h3 className="font-bold text-sm">ترتيب الشلة المباشر ({roomCode})</h3>
                </div>
                <span className="text-xs text-slate-500">{leaderboard.length} مشاركين</span>
              </div>

              {leaderboard.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6 bg-[#F7F4EE] rounded-2xl">
                  لا توجد توقعات مسجلة بعد في هذه الغرفة. كن أول من يتوقع!
                </p>
              ) : (
                <div className="space-y-2.5">
                  {leaderboard.map((friend, index) => {
                    const isMe = friend.name === playerName;
                    return (
                      <div
                        key={friend.name}
                        className={`p-3.5 rounded-2xl flex items-center justify-between border ${
                          isMe ? 'bg-[#1C2430] text-white border-[#1C2430]' : 'bg-[#F7F4EE] text-[#1C2430] border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                              index === 0 ? 'bg-[#E3F553] text-[#1C2430]' : 'bg-white/20'
                            }`}
                          >
                            {index + 1}
                          </span>
                          <div>
                            <div className="font-bold text-xs sm:text-sm">
                              {friend.name} {isMe && '(أنت)'}
                            </div>
                            <div className={`text-[11px] ${isMe ? 'text-white/70' : 'text-slate-500'}`}>
                              {friend.count} توقعات مسجلة
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Flame className="w-3.5 h-3.5 text-amber-500" />
                          <span className="font-bold text-sm">{friend.points} نقطة</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: SCHEDULE */}
        {activeTab === 'schedule' && (
          <div className="space-y-3 animate-panel">
            {matches.map((m) => {
              const isSelected = m.id === activeMatch.id;
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    setSelectedMatchId(m.id);
                    setActiveTab('match');
                  }}
                  className={`w-full text-right p-4 rounded-3xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#1C2430] text-white border-[#1C2430]'
                      : 'bg-white text-[#1C2430] border-[#E6E0D4] hover:border-[#1C2430]/40'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          m.status === 'LIVE'
                            ? 'bg-[#E3F553] text-[#1C2430]'
                            : isSelected
                            ? 'bg-white/15 text-white'
                            : 'bg-[#F7F4EE] text-slate-600'
                        }`}
                      >
                        {m.status === 'LIVE' ? `مباشر ${m.minute}'` : m.status === 'FT' ? 'انتهت' : m.kickoff}
                      </span>
                      <span className={`text-xs ${isSelected ? 'text-white/70' : 'text-slate-500'}`}>
                        {m.league}
                      </span>
                    </div>
                    <div className="font-bold text-sm">
                      {m.home.name} <span className="mx-1.5 opacity-60">vs</span> {m.away.name}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-bold text-base">
                      {m.home.score} - {m.away.score}
                    </span>
                    <ChevronLeft className="w-4 h-4 opacity-60" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>

      {/* Mobile Floating Bottom Navigation Pill */}
      <nav className="md:hidden fixed bottom-3 inset-x-4 z-40">
        <div className="max-w-md mx-auto bg-[#1C2430] text-white rounded-full p-1.5 flex items-center justify-around shadow-lg">
          {[
            { id: 'schedule', label: 'المباريات', icon: Calendar },
            { id: 'match', label: 'المباراة', icon: ShieldCheck },
            { id: 'predictions', label: 'التوقعات', icon: Users }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex-1 py-2 px-3 rounded-full flex items-center justify-center gap-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                  active ? 'bg-[#E3F553] text-[#1C2430]' : 'text-white/80'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}