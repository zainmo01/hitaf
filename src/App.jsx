import React, { useState, useEffect } from 'react';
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
  Flame
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from './supabaseClient';

const INITIAL_MATCHES = [
  {
    id: 'm1',
    league: 'الدوري الإسباني',
    stadium: 'سانتياغو برنابيو',
    status: 'LIVE',
    minute: 74,
    home: {
      name: 'ريال مدريد',
      short: 'RMA',
      score: 2,
      formation: '4-3-3',
      kit: {
        label: 'الطقم الأساسي الأبيض',
        shirt: '#FFFFFF',
        trim: '#D4AF37',
        shorts: '#FFFFFF',
        socks: '#FFFFFF',
        gk: '#10B981'
      },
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
      kit: {
        label: 'الطقم الأساسي بلوغرانا',
        shirt: '#A50044',
        trim: '#004D98',
        shorts: '#004D98',
        socks: '#A50044',
        gk: '#F59E0B'
      },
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
  },
  {
    id: 'm2',
    league: 'الدوري الإنجليزي',
    stadium: 'أنفيلد',
    status: 'LIVE',
    minute: 58,
    home: {
      name: 'ليفربول',
      short: 'LIV',
      score: 1,
      formation: '4-3-3',
      kit: {
        label: 'الطقم الأحمر الكامل',
        shirt: '#C8102E',
        trim: '#FFFFFF',
        shorts: '#C8102E',
        socks: '#C8102E',
        gk: '#111827'
      },
      players: [
        { num: 1, name: 'أليسون', rating: 7.8, x: 50, y: 90, isGk: true },
        { num: 66, name: 'أرنولد', rating: 7.9, x: 84, y: 74 },
        { num: 5, name: 'كوناتي', rating: 7.4, x: 62, y: 77 },
        { num: 4, name: 'فان دايك', rating: 8.0, x: 38, y: 77 },
        { num: 26, name: 'روبرتسون', rating: 7.3, x: 16, y: 74 },
        { num: 38, name: 'جرافنبرخ', rating: 7.7, x: 68, y: 60 },
        { num: 10, name: 'ماك أليستر', rating: 7.6, x: 32, y: 60 },
        { num: 8, name: 'سوبوسلاي', rating: 7.5, x: 50, y: 52 },
        { num: 11, name: 'محمد صلاح', rating: 8.9, x: 82, y: 40 },
        { num: 9, name: 'نونيز', rating: 7.2, x: 50, y: 38 },
        { num: 7, name: 'لويس دياز', rating: 7.8, x: 18, y: 40 }
      ]
    },
    away: {
      name: 'مانشستر سيتي',
      short: 'MCI',
      score: 1,
      formation: '4-1-4-1',
      kit: {
        label: 'الطقم السماوي الرسمي',
        shirt: '#6CABDD',
        trim: '#1C2C5B',
        shorts: '#FFFFFF',
        socks: '#6CABDD',
        gk: '#F97316'
      },
      players: [
        { num: 31, name: 'إيدرسون', rating: 7.1, x: 50, y: 8, isGk: true },
        { num: 2, name: 'ووكر', rating: 7.0, x: 16, y: 22 },
        { num: 3, name: 'دياز', rating: 7.5, x: 38, y: 19 },
        { num: 25, name: 'أكانجي', rating: 7.3, x: 62, y: 19 },
        { num: 24, name: 'جفارديول', rating: 7.7, x: 84, y: 22 },
        { num: 8, name: 'كوفاسيتش', rating: 7.4, x: 50, y: 31 },
        { num: 20, name: 'برناردو', rating: 7.8, x: 20, y: 42 },
        { num: 17, name: 'دي بروين', rating: 8.4, x: 40, y: 41 },
        { num: 47, name: 'فودين', rating: 7.9, x: 60, y: 41 },
        { num: 11, name: 'دوكو', rating: 7.6, x: 80, y: 42 },
        { num: 9, name: 'هالاند', rating: 8.1, x: 50, y: 53 }
      ]
    }
  },
  {
    id: 'm3',
    league: 'الدوري المصري الممتاز',
    stadium: 'ستاد القاهرة الدولي',
    status: 'UPCOMING',
    minute: 0,
    kickoff: '21:00',
    home: {
      name: 'الأهلي',
      short: 'ASC',
      score: 0,
      formation: '4-3-3',
      kit: {
        label: 'الطقم الأحمر الأساسي',
        shirt: '#D00000',
        trim: '#FFFFFF',
        shorts: '#FFFFFF',
        socks: '#D00000',
        gk: '#22C55E'
      },
      players: [
        { num: 1, name: 'الشناوي', rating: 7.5, x: 50, y: 90, isGk: true },
        { num: 30, name: 'هاني', rating: 7.2, x: 84, y: 74 },
        { num: 5, name: 'ربيعة', rating: 7.4, x: 62, y: 77 },
        { num: 6, name: 'ياسر', rating: 7.3, x: 38, y: 77 },
        { num: 11, name: 'عطية الله', rating: 7.6, x: 16, y: 74 },
        { num: 13, name: 'مروان', rating: 7.8, x: 50, y: 61 },
        { num: 22, name: 'إمام عاشور', rating: 8.4, x: 72, y: 56 },
        { num: 19, name: 'أفشة', rating: 7.7, x: 28, y: 56 },
        { num: 14, name: 'الشحات', rating: 7.9, x: 80, y: 41 },
        { num: 9, name: 'وسام أبو علي', rating: 8.3, x: 50, y: 38 },
        { num: 12, name: 'رضا سليم', rating: 7.5, x: 20, y: 41 }
      ]
    },
    away: {
      name: 'الزمالك',
      short: 'ZSC',
      score: 0,
      formation: '4-2-3-1',
      kit: {
        label: 'الأبيض بخطين حمر',
        shirt: '#FFFFFF',
        trim: '#DC2626',
        shorts: '#FFFFFF',
        socks: '#FFFFFF',
        gk: '#3B82F6'
      },
      players: [
        { num: 16, name: 'عواد', rating: 7.4, x: 50, y: 8, isGk: true },
        { num: 4, name: 'عمر جابر', rating: 7.3, x: 16, y: 22 },
        { num: 28, name: 'الونش', rating: 7.6, x: 38, y: 19 },
        { num: 5, name: 'المثلوثي', rating: 7.5, x: 62, y: 19 },
        { num: 13, name: 'فتوح', rating: 7.7, x: 84, y: 22 },
        { num: 8, name: 'دونجا', rating: 7.5, x: 36, y: 33 },
        { num: 19, name: 'السعيد', rating: 8.0, x: 64, y: 33 },
        { num: 25, name: 'زيزو', rating: 8.6, x: 18, y: 45 },
        { num: 14, name: 'ناصر ماهر', rating: 7.8, x: 50, y: 44 },
        { num: 7, name: 'مصطفى شلبي', rating: 7.4, x: 82, y: 45 },
        { num: 30, name: 'الجزيري', rating: 7.7, x: 50, y: 53 }
      ]
    }
  }
];

const INITIAL_FRIENDS = [
  { id: 'f1', name: 'مصطفى (أنت)', handle: '@mustafa', points: 42, streak: 3, isMe: true },
  { id: 'f2', name: 'أحمد طارق', handle: '@ahmad_t', points: 39, streak: 2, isMe: false },
  { id: 'f3', name: 'كريم عادل', handle: '@karim99', points: 35, streak: 1, isMe: false },
  { id: 'f4', name: 'عمر خالد', handle: '@omar_k', points: 28, streak: 0, isMe: false }
];

const JerseyIcon = ({ shirt, trim, shorts, socks, number, size = 'md' }) => {
  const isSmall = size === 'sm';
  const dim = isSmall ? 'w-7 h-7' : 'w-11 h-12';
  return (
    <svg viewBox="0 0 64 72" className={`${dim} drop-shadow-sm select-none`}>
      {/* Shirt */}
      <path
        d="M18 8 L26 4 H38 L46 8 L58 18 L51 27 L44 22 V44 H20 V22 L13 27 L6 18 Z"
        fill={shirt}
        stroke={trim}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Stripe / Trim accent */}
      <rect x="21" y="26" width="22" height="5" fill={trim} opacity="0.85" />
      {number && (
        <text
          x="32"
          y="23"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill={shirt === '#FFFFFF' ? '#1C2430' : '#FFFFFF'}
        >
          {number}
        </text>
      )}
      {!isSmall && (
        <>
          {/* Shorts */}
          <path d="M21 46 H43 L45 58 H34 L32 52 L30 58 H19 Z" fill={shorts} stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Socks */}
          <rect x="22" y="60" width="6" height="9" rx="2" fill={socks} stroke="#CBD5E1" strokeWidth="1" />
          <rect x="36" y="60" width="6" height="9" rx="2" fill={socks} stroke="#CBD5E1" strokeWidth="1" />
        </>
      )}
    </svg>
  );
};

export default function App() {
  const [matches, setMatches] = useState(INITIAL_MATCHES);
  const [selectedMatchId, setSelectedMatchId] = useState('m1');
  const [activeTab, setActiveTab] = useState('match'); // match | predictions | schedule
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [copied, setCopied] = useState(false);
  const [predictions, setPredictions] = useState({
    m1: { home: 2, away: 2 },
    m2: { home: 2, away: 1 },
    m3: { home: 1, away: 0 }
  });

  const activeMatch = matches.find((m) => m.id === selectedMatchId) || matches[0];
  const currentPred = predictions[activeMatch.id] || { home: 0, away: 0 };

  // Optional Realtime Subscription if Supabase credentials are added
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const channel = supabase
      .channel('hitaf-live-updates')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'matches' }, (payload) => {
        const updated = payload.new;
        setMatches((prev) =>
          prev.map((m) =>
            m.id === updated.id
              ? {
                  ...m,
                  minute: updated.minute,
                  status: updated.status,
                  home: { ...m.home, score: updated.home_score },
                  away: { ...m.away, score: updated.away_score }
                }
              : m
          )
        );
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const handleGoalSimulation = () => {
    setMatches((prev) =>
      prev.map((m) => {
        if (m.id !== activeMatch.id) return m;
        const scoreHome = Math.random() > 0.45;
        return {
          ...m,
          status: 'LIVE',
          minute: m.minute === 0 ? 12 : Math.min(90, m.minute + 3),
          home: { ...m.home, score: scoreHome ? m.home.score + 1 : m.home.score },
          away: { ...m.away, score: !scoreHome ? m.away.score + 1 : m.away.score }
        };
      })
    );
  };

  const updatePrediction = (side, delta) => {
    setPredictions((prev) => {
      const curr = prev[activeMatch.id] || { home: 0, away: 0 };
      return {
        ...prev,
        [activeMatch.id]: {
          ...curr,
          [side]: Math.max(0, Math.min(15, curr[side] + delta))
        }
      };
    });
  };

  const copyInviteLink = () => {
    const link = `${window.location.origin}/?room=HITAF-2026`;
    navigator.clipboard?.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  // Compute live leaderboard points dynamically
  const leaderboard = INITIAL_FRIENDS.map((friend) => {
    if (!friend.isMe) return friend;
    let bonus = 0;
    matches.forEach((m) => {
      const p = predictions[m.id];
      if (!p) return;
      if (p.home === m.home.score && p.away === m.away.score) bonus += 5;
      else if (Math.sign(p.home - p.away) === Math.sign(m.home.score - m.away.score)) bonus += 2;
    });
    return { ...friend, points: friend.points + bonus };
  }).sort((a, b) => b.points - a.points);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F4EE] text-[#1C2430] pb-24 md:pb-12">
      {/* Top Floating Pill Header */}
      <header className="sticky top-3 z-40 px-4">
        <div className="max-w-4xl mx-auto h-14 bg-white/90 backdrop-blur-md border border-[#E6E0D4] rounded-full px-3 flex items-center justify-between shadow-sm">
          {/* Brand */}
          <div className="flex items-center gap-2.5 pr-1">
            <div className="w-9 h-9 rounded-full bg-[#1C2430] text-[#E3F553] flex items-center justify-center">
              <Radio className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-sm tracking-tight block">هتاف | Hitaf</span>
              <span className="text-[10px] text-slate-500 hidden sm:block">نتائج مباشرة وتوقعات الشلة</span>
            </div>
          </div>

          {/* Desktop Navigation Pills */}
          <nav className="hidden md:flex items-center bg-[#F2EFE8] p-1 rounded-full">
            {[
              { id: 'match', label: 'المباراة والتشكيل' },
              { id: 'predictions', label: 'توقعات الشلة' },
              { id: 'schedule', label: 'جدول المباريات' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#1C2430] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#1C2430]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Invite Button */}
          <button
            onClick={copyInviteLink}
            className="h-9 px-3.5 rounded-full bg-[#E3F553] hover:bg-[#d8eb42] text-[#1C2430] text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-transform active:scale-95"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'تم النسخ' : 'دعوة الشلة'}</span>
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-4xl mx-auto px-4 pt-5 space-y-5">
        {/* Hero Scoreboard Card (DRIVA Inspired Slate-Blue Card) */}
        <section className="bg-gradient-to-br from-[#6C829D] to-[#566B85] text-white rounded-3xl p-5 shadow-sm relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E3F553] text-[#1C2430] text-[11px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1C2430] animate-ping" />
                {activeMatch.status === 'LIVE' ? `مباشر • ${activeMatch.minute}'` : `اليوم • ${activeMatch.kickoff}`}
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

          {/* Teams & Score */}
          <div className="grid grid-cols-3 items-center text-center py-2">
            {/* Home */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center font-bold text-sm border border-white/20">
                {activeMatch.home.short}
              </div>
              <div>
                <h2 className="font-bold text-sm sm:text-base">{activeMatch.home.name}</h2>
                <span className="text-[11px] text-white/75">{activeMatch.home.formation}</span>
              </div>
            </div>

            {/* Score Pill */}
            <div className="flex flex-col items-center gap-2">
              <div className="px-5 py-2.5 rounded-2xl bg-[#1C2430] text-white font-bold text-2xl sm:text-3xl tracking-wider shadow-inner">
                {activeMatch.home.score} : {activeMatch.away.score}
              </div>
              <span className="text-[11px] text-white/80">
                توقعك: {currentPred.home} - {currentPred.away}
              </span>
            </div>

            {/* Away */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center font-bold text-sm border border-white/20">
                {activeMatch.away.short}
              </div>
              <div>
                <h2 className="font-bold text-sm sm:text-base">{activeMatch.away.name}</h2>
                <span className="text-[11px] text-white/75">{activeMatch.away.formation}</span>
              </div>
            </div>
          </div>

          {/* Segmented Progress Bar (DRIVA Style) */}
          <div className="mt-5 bg-[#E3F553] text-[#1C2430] rounded-2xl p-3 flex items-center justify-between gap-3">
            <span className="text-xs font-bold whitespace-nowrap">
              {isSupabaseConfigured ? 'متصل بـ Supabase Live' : 'وضع المعاينة الحية'}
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
              {activeMatch.status === 'LIVE' ? `${Math.min(100, Math.round((activeMatch.minute / 90) * 100))}%` : 'قريباً'}
            </span>
          </div>
        </section>

        {/* TAB 1: MATCH & UNIFORM KITS + PITCH */}
        {activeTab === 'match' && (
          <div className="space-y-5 animate-panel">
            {/* Official Matchday Kits Cards */}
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
                      <JerseyIcon
                        shirt={team.kit.gk}
                        trim="#FFFFFF"
                        shorts={team.kit.gk}
                        socks={team.kit.gk}
                        number="1"
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5">الحارس</span>
                    </div>
                    <div className="text-center">
                      <JerseyIcon
                        shirt={team.kit.shirt}
                        trim={team.kit.trim}
                        shorts={team.kit.shorts}
                        socks={team.kit.socks}
                        number="10"
                      />
                      <span className="text-[9px] text-slate-500 block mt-0.5">اللاعبون</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Tactical Pitch with Uniform Jerseys */}
            <div className="bg-white border border-[#E6E0D4] rounded-3xl p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-sm">التشكيل الرسمي بالأطقم الموحدة</h3>
                {selectedPlayer ? (
                  <span className="text-xs bg-[#1C2430] text-[#E3F553] px-3 py-1 rounded-full font-semibold">
                    #{selectedPlayer.num} {selectedPlayer.name} • تقييم {selectedPlayer.rating}
                  </span>
                ) : (
                  <span className="text-xs text-slate-500">اضغط على أي لاعب لعرض تقييمه</span>
                )}
              </div>

              <div className="relative w-full h-[520px] sm:h-[580px] rounded-2xl bg-gradient-to-b from-[#2E6F40] via-[#347B47] to-[#2E6F40] overflow-hidden border border-emerald-900/20">
                {/* Pitch Markings */}
                <div className="absolute inset-3 border-2 border-white/30 rounded-xl pointer-events-none" />
                <div className="absolute top-1/2 left-3 right-3 h-0.5 bg-white/30 pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-2 border-white/30 pointer-events-none" />
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-40 h-16 border-2 border-t-0 border-white/30 pointer-events-none" />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-40 h-16 border-2 border-b-0 border-white/30 pointer-events-none" />

                {/* Away Players (Top Half) */}
                {activeMatch.away.players.map((p) => (
                  <button
                    key={`away-${p.num}`}
                    onClick={() => setSelectedPlayer({ ...p, team: activeMatch.away.name })}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform hover:scale-110 focus:outline-none"
                  >
                    <JerseyIcon
                      size="sm"
                      shirt={p.isGk ? activeMatch.away.kit.gk : activeMatch.away.kit.shirt}
                      trim={activeMatch.away.kit.trim}
                      number={p.num}
                    />
                    <span className="mt-0.5 px-1.5 py-0.5 rounded bg-[#1C2430]/85 text-white text-[10px] font-medium whitespace-nowrap">
                      {p.name}
                    </span>
                  </button>
                ))}

                {/* Home Players (Bottom Half) */}
                {activeMatch.home.players.map((p) => (
                  <button
                    key={`home-${p.num}`}
                    onClick={() => setSelectedPlayer({ ...p, team: activeMatch.home.name })}
                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group transition-transform hover:scale-110 focus:outline-none"
                  >
                    <JerseyIcon
                      size="sm"
                      shirt={p.isGk ? activeMatch.home.kit.gk : activeMatch.home.kit.shirt}
                      trim={activeMatch.home.kit.trim}
                      number={p.num}
                    />
                    <span className="mt-0.5 px-1.5 py-0.5 rounded bg-white/95 text-[#1C2430] text-[10px] font-bold whitespace-nowrap shadow-sm">
                      {p.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FRIENDS PREDICTIONS & LEADERBOARD */}
        {activeTab === 'predictions' && (
          <div className="space-y-5 animate-panel">
            {/* Your Prediction Box */}
            <div className="bg-white border border-[#E6E0D4] rounded-3xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-bold text-sm">توقعك لنتيجة {activeMatch.home.name} × {activeMatch.away.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">النتيجة الصحيحة = 5 نقاط • الفائز الصحيح = نقطتان</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#E3F553] text-xs font-bold">
                  غرفة HITAF-2026
                </span>
              </div>

              <div className="grid grid-cols-3 items-center gap-3 bg-[#F7F4EE] p-4 rounded-2xl">
                <div className="text-center space-y-2">
                  <span className="font-bold text-xs block">{activeMatch.home.name}</span>
                  <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-[#E6E0D4]">
                    <button
                      onClick={() => updatePrediction('home', -1)}
                      className="w-6 h-6 rounded-full bg-[#F7F4EE] font-bold text-sm"
                    >
                      -
                    </button>
                    <span className="font-bold text-base w-5 text-center">{currentPred.home}</span>
                    <button
                      onClick={() => updatePrediction('home', 1)}
                      className="w-6 h-6 rounded-full bg-[#1C2430] text-white font-bold text-sm"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-center text-xs font-bold text-slate-400">VS</div>

                <div className="text-center space-y-2">
                  <span className="font-bold text-xs block">{activeMatch.away.name}</span>
                  <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-[#E6E0D4]">
                    <button
                      onClick={() => updatePrediction('away', -1)}
                      className="w-6 h-6 rounded-full bg-[#F7F4EE] font-bold text-sm"
                    >
                      -
                    </button>
                    <span className="font-bold text-base w-5 text-center">{currentPred.away}</span>
                    <button
                      onClick={() => updatePrediction('away', 1)}
                      className="w-6 h-6 rounded-full bg-[#1C2430] text-white font-bold text-sm"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Friends Leaderboard */}
            <div className="bg-white border border-[#E6E0D4] rounded-3xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <h3 className="font-bold text-sm">ترتيب الشلة المباشر</h3>
                </div>
                <span className="text-xs text-slate-500">{leaderboard.length} أصدقاء</span>
              </div>

              <div className="space-y-2.5">
                {leaderboard.map((friend, index) => (
                  <div
                    key={friend.id}
                    className={`p-3.5 rounded-2xl flex items-center justify-between border ${
                      friend.isMe
                        ? 'bg-[#1C2430] text-white border-[#1C2430]'
                        : 'bg-[#F7F4EE] text-[#1C2430] border-transparent'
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
                        <div className="font-bold text-xs sm:text-sm">{friend.name}</div>
                        <div className={`text-[11px] ${friend.isMe ? 'text-white/70' : 'text-slate-500'}`}>
                          {friend.handle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {friend.streak > 0 && (
                        <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500 font-semibold">
                          <Flame className="w-3 h-3" /> {friend.streak}
                        </span>
                      )}
                      <span className="font-bold text-sm">{friend.points} نقطة</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ALL MATCHES SCHEDULE */}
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
                        {m.status === 'LIVE' ? `مباشر ${m.minute}'` : m.kickoff}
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
            { id: 'match', label: 'المباراة', icon: ShieldCheck },
            { id: 'predictions', label: 'التوقعات', icon: Users },
            { id: 'schedule', label: 'المباريات', icon: Calendar }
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
