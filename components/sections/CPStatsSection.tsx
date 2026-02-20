"use client"

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BlurFade } from '../ui/blur-fade';
import { MagicCard } from '../ui/magic-card';
import { Highlighter } from '../ui/highlighter';

import { ExternalLink, TrendingUp, Trophy, Target, Zap, Loader2, AlertCircle, Star, BarChart3, Hash, Award, Swords, CheckCircle } from 'lucide-react';
import { SiLeetcode, SiCodeforces, SiCodechef } from 'react-icons/si';

// ─── Types ──────────────────────────────────────────────────
interface CodeforcesData {
    handle: string;
    rating: number;
    maxRating: number;
    rank: string;
    maxRank: string;
    contests_count: number;
    solved_problems_count: number;
    contribution: number;
    friendOfCount: number;
    rating_history: {
        contestName: string;
        oldRating: number;
        newRating: number;
        ratingUpdateTimeSeconds: number;
        rank: number;
    }[];
}

interface LeetCodeData {
    totalSolved?: number;
    totalQuestions?: number;
    easySolved?: number;
    totalEasy?: number;
    mediumSolved?: number;
    totalMedium?: number;
    hardSolved?: number;
    totalHard?: number;
    acceptanceRate?: number;
    ranking?: number;
    reputation?: number;
    contestRating?: number;
    maxRating?: number;
}

interface CodeChefData {
    handle: string;
    rating: number;
    maxRating: number;
    stars: number;
    totalSolved: number;
    contestsParticipated: number;
    globalRank: number;
    countryRank: number;
}

interface CPData {
    codeforces: CodeforcesData | null;
    leetcode: LeetCodeData | null;
    errors: string[];
}

// ─── Hardcoded CodeChef Data ────────────────────────────────
const codechefData: CodeChefData = {
    handle: 'ruchir_73',
    rating: 1728,
    maxRating: 1729,
    stars: 3,
    totalSolved: 117,
    contestsParticipated: 28,
    globalRank: 7399,
    countryRank: 6402,
};

// ─── Animated Counter ──────────────────────────────────────
function useAnimatedCounter(target: number, duration = 1200) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView || target <= 0) return;
        let start = 0;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, [isInView, target, duration]);

    return { count, ref };
}

const CounterValue = ({ value, label, icon, suffix }: { value: number; label: string; icon?: React.ReactNode; suffix?: string }) => {
    const { count, ref } = useAnimatedCounter(value);
    return (
        <div ref={ref} className="flex flex-col items-center gap-1 p-3 rounded-xl bg-secondary/40 border border-border/50">
            {icon && <div className="text-muted-foreground mb-0.5">{icon}</div>}
            <span className="text-xl md:text-2xl font-bold tabular-nums text-foreground">
                {count.toLocaleString()}{suffix || ''}
            </span>
            <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{label}</span>
        </div>
    );
};

// ─── Codeforces Rating Mini-Chart ──────────────────────────
const RatingChart = ({ history }: { history: CodeforcesData['rating_history'] }) => {
    if (!history || history.length < 2) return null;

    const ratings = history.map(h => h.newRating);
    const minR = Math.min(...ratings) - 50;
    const maxR = Math.max(...ratings) + 50;
    const range = maxR - minR || 1;

    const width = 100;
    const height = 40;

    const points = ratings.map((r, i) => {
        const x = (i / (ratings.length - 1)) * width;
        const y = height - ((r - minR) / range) * height;
        return `${x},${y}`;
    }).join(' ');

    // Area path (fill under the line)
    const areaPath = `M0,${height} L${points.split(' ').map((p, i) => {
        const [x, y] = p.split(',');
        return `${x},${y}`;
    }).join(' L')} L${width},${height} Z`;

    return (
        <div className="mt-2">
            <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                <span>Rating History</span>
                <span className="tabular-nums">{history.length} contests</span>
            </div>
            <svg
                viewBox={`-2 -2 ${width + 4} ${height + 4}`}
                className="w-full h-16"
                preserveAspectRatio="none"
            >
                {/* Area fill */}
                <motion.path
                    d={areaPath}
                    fill="rgba(24,144,255,0.1)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                />
                {/* Line */}
                <motion.polyline
                    points={points}
                    fill="none"
                    stroke="#1890FF"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 0.3, ease: 'easeOut' }}
                    viewport={{ once: true }}
                />
                {/* End dot */}
                <motion.circle
                    cx={(ratings.length - 1) / (ratings.length - 1) * width}
                    cy={height - ((ratings[ratings.length - 1] - minR) / range) * height}
                    r="2"
                    fill="#1890FF"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2.3, duration: 0.3 }}
                    viewport={{ once: true }}
                />
            </svg>
        </div>
    );
};

// ─── Difficulty Bar ────────────────────────────────────────
const DifficultyBar = ({ easy, medium, hard, total }: { easy: number; medium: number; hard: number; total: number }) => {
    if (total === 0) return null;
    return (
        <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs text-muted-foreground font-medium">
                <span>Problem Breakdown</span>
                <span className="tabular-nums">{total} solved</span>
            </div>
            <div className="flex gap-0.5 h-2.5 rounded-full overflow-hidden bg-secondary/60">
                <motion.div
                    className="h-full rounded-l-full"
                    style={{ backgroundColor: '#00B8A3' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(easy / total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                    viewport={{ once: true }}
                />
                <motion.div
                    className="h-full"
                    style={{ backgroundColor: '#FFC01E' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(medium / total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                    viewport={{ once: true }}
                />
                <motion.div
                    className="h-full rounded-r-full"
                    style={{ backgroundColor: '#FF375F' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(hard / total) * 100}%` }}
                    transition={{ duration: 1, delay: 0.7, ease: 'easeOut' }}
                    viewport={{ once: true }}
                />
            </div>
            <div className="flex justify-between text-[11px]">
                {[
                    { label: 'Easy', value: easy, color: '#00B8A3' },
                    { label: 'Medium', value: medium, color: '#FFC01E' },
                    { label: 'Hard', value: hard, color: '#FF375F' },
                ].map((d) => (
                    <span key={d.label} className="flex items-center gap-1.5 text-muted-foreground">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                        {d.label}
                        <span className="font-semibold text-foreground">{d.value}</span>
                    </span>
                ))}
            </div>
        </div>
    );
};

// ─── Skeleton Loader ────────────────────────────────────────
const StatCardSkeleton = () => (
    <div className="rounded-2xl border border-border bg-card/50 p-5 animate-pulse">
        <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-secondary" />
            <div className="space-y-2">
                <div className="h-4 w-24 bg-secondary rounded" />
                <div className="h-3 w-16 bg-secondary/60 rounded" />
            </div>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-4">
            {[1, 2, 3].map(i => (
                <div key={i} className="h-16 bg-secondary/40 rounded-xl" />
            ))}
        </div>
        <div className="h-8 bg-secondary/30 rounded-full" />
    </div>
);

// ─── LeetCode Card ─────────────────────────────────────────
const LeetCodeCard = ({ data }: { data: LeetCodeData }) => {
    const totalSolved = data.totalSolved || 0;
    const easy = data.easySolved || 0;
    const medium = data.mediumSolved || 0;
    const hard = data.hardSolved || 0;

    return (
        <MagicCard
            className="rounded-2xl"
            gradientFrom="#FFA116"
            gradientTo="#FF6B00"
            gradientColor="rgba(255, 161, 22, 0.12)"
        >
            <div className="p-5 space-y-5">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                            <SiLeetcode size={20} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-foreground text-base">LeetCode</h3>
                            <p className="text-xs text-muted-foreground">@Ruchir73</p>
                        </div>
                    </div>
                    <motion.a
                        href="https://leetcode.com/u/Ruchir73/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <ExternalLink size={16} />
                    </motion.a>
                </div>

                {/* Current Rating */}
                {data.contestRating ? (
                    <div className="flex items-end gap-4">
                        <div>
                            <p className="text-xs text-muted-foreground mb-1">Current Rating</p>
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-bold tabular-nums" style={{ color: '#FFA116' }}>{Math.round(data.contestRating)}</span>
                            </div>
                        </div>
                    </div>
                ) : null}

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2">
                    <CounterValue value={totalSolved} label="Solved" icon={<Target size={14} />} />
                    <CounterValue value={data.ranking || 0} label="Ranking" icon={<Hash size={14} />} />
                    {data.maxRating ? (
                        <CounterValue value={data.maxRating} label="Max Rating" icon={<TrendingUp size={14} />} />
                    ) : (
                        <CounterValue value={Math.round(data.acceptanceRate || 0)} label="Accept %" icon={<BarChart3 size={14} />} suffix="%" />
                    )}
                </div>

                {/* Difficulty Breakdown */}
                <DifficultyBar easy={easy} medium={medium} hard={hard} total={totalSolved} />

                {/* Progress rings for each difficulty */}
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { label: 'Easy', solved: easy, total: data.totalEasy || 0, color: '#00B8A3' },
                        { label: 'Medium', solved: medium, total: data.totalMedium || 0, color: '#FFC01E' },
                        { label: 'Hard', solved: hard, total: data.totalHard || 0, color: '#FF375F' },
                    ].map((d) => (
                        <div key={d.label} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/30 border border-border/30">
                            <div className="relative w-8 h-8">
                                <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                                    <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="3" className="text-secondary/60" />
                                    <motion.circle
                                        cx="18" cy="18" r="15" fill="none"
                                        stroke={d.color}
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeDasharray={`${2 * Math.PI * 15}`}
                                        initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
                                        whileInView={{
                                            strokeDashoffset: d.total > 0
                                                ? 2 * Math.PI * 15 * (1 - d.solved / d.total)
                                                : 2 * Math.PI * 15
                                        }}
                                        transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                                        viewport={{ once: true }}
                                    />
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] text-muted-foreground">{d.label}</span>
                                <span className="text-xs font-semibold text-foreground">
                                    {d.solved}<span className="text-muted-foreground font-normal">/{d.total}</span>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </MagicCard>
    );
};

// ─── Codeforces Card ───────────────────────────────────────
const CodeforcesCard = ({ data }: { data: CodeforcesData }) => {
    const rank = data.rank || 'unrated';
    const maxRank = data.maxRank || 'unrated';

    const getRankColor = (r: string): string => {
        const colors: Record<string, string> = {
            newbie: '#808080',
            pupil: '#008000',
            specialist: '#03A89E',
            expert: '#0000FF',
            'candidate master': '#AA00AA',
            master: '#FF8C00',
            'international master': '#FF8C00',
            grandmaster: '#FF0000',
            'international grandmaster': '#FF0000',
            'legendary grandmaster': '#FF0000',
        };
        return colors[r.toLowerCase()] || '#1890FF';
    };

    const rankColor = getRankColor(rank);

    return (
        <MagicCard
            className="rounded-2xl"
            gradientFrom="#1890FF"
            gradientTo="#0050B3"
            gradientColor="rgba(24, 144, 255, 0.12)"
        >
            <div className="p-5 space-y-5">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                            <SiCodeforces size={20} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-foreground text-base">Codeforces</h3>
                            <p className="text-xs text-muted-foreground">@ruchir_73</p>
                        </div>
                    </div>
                    <motion.a
                        href="https://codeforces.com/profile/ruchir_73"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <ExternalLink size={16} />
                    </motion.a>
                </div>

                {/* Current Rating + Rank */}
                <div className="flex items-end gap-4">
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Current Rating</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold tabular-nums" style={{ color: rankColor }}>{data.rating || '—'}</span>
                            <span className="text-sm font-medium capitalize" style={{ color: rankColor }}>{rank}</span>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2">
                    <CounterValue value={data.maxRating || 0} label="Max Rating" icon={<TrendingUp size={14} />} />
                    <CounterValue value={data.contests_count || 0} label="Contests" icon={<Swords size={14} />} />
                    <CounterValue value={data.solved_problems_count || 0} label="Solved" icon={<CheckCircle size={14} />} />
                </div>

                {/* Rating History Chart */}
                {data.rating_history && data.rating_history.length > 2 && (
                    <RatingChart history={data.rating_history} />
                )}

                {/* Max Rank Badge */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 border border-border/40">
                    <div className="p-2 rounded-lg bg-blue-500/10">
                        <Zap size={16} className="text-blue-500" />
                    </div>
                    <div className="flex-1">
                        <p className="text-xs text-muted-foreground">Max Rank Achieved</p>
                        <p className="text-sm font-semibold capitalize" style={{ color: getRankColor(maxRank) }}>{maxRank}</p>
                    </div>
                    <span className="text-lg font-bold tabular-nums" style={{ color: getRankColor(maxRank) }}>
                        {data.maxRating || '—'}
                    </span>
                </div>
            </div>
        </MagicCard>
    );
};

// ─── CodeChef Card ──────────────────────────────────────────
const CodeChefCard = ({ data }: { data: CodeChefData }) => {
    const getStarColor = (stars: number): string => {
        const colors: Record<number, string> = {
            1: '#666666',
            2: '#1E7D22',
            3: '#3366CC',
            4: '#684273',
            5: '#FFBF00',
            6: '#FF7F00',
            7: '#FF0000',
        };
        return colors[stars] || '#666666';
    };

    const starColor = getStarColor(data.stars);

    return (
        <MagicCard
            className="rounded-2xl"
            gradientFrom="#5B4638"
            gradientTo="#8B6914"
            gradientColor="rgba(91, 70, 56, 0.12)"
        >
            <div className="p-5 space-y-5">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-700/10 flex items-center justify-center text-amber-700 dark:text-amber-500">
                            <SiCodechef size={22} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-foreground text-base">CodeChef</h3>
                            <p className="text-xs text-muted-foreground">@{data.handle}</p>
                        </div>
                    </div>
                    <motion.a
                        href={`https://www.codechef.com/users/${data.handle}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        <ExternalLink size={16} />
                    </motion.a>
                </div>

                {/* Current Rating + Stars */}
                <div className="flex items-end gap-4">
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Current Rating</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-bold tabular-nums" style={{ color: starColor }}>{data.rating}</span>
                            <span className="flex items-center gap-0.5">
                                {Array.from({ length: data.stars }).map((_, i) => (
                                    <Star key={i} size={14} fill={starColor} color={starColor} />
                                ))}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-2">
                    <CounterValue value={data.maxRating} label="Max Rating" icon={<TrendingUp size={14} />} />
                    <CounterValue value={data.contestsParticipated} label="Contests" icon={<Swords size={14} />} />
                    <CounterValue value={data.totalSolved} label="Solved" icon={<CheckCircle size={14} />} />
                </div>

                {/* Rankings */}
                <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 border border-border/40">
                        <div className="p-2 rounded-lg bg-amber-500/10">
                            <Award size={16} className="text-amber-600 dark:text-amber-500" />
                        </div>
                        <div>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Global Rank</p>
                            <p className="text-sm font-bold text-foreground tabular-nums">#{data.globalRank.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30 border border-border/40">
                        <div className="p-2 rounded-lg bg-emerald-500/10">
                            <Trophy size={16} className="text-emerald-600 dark:text-emerald-500" />
                        </div>
                        <div>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Country Rank</p>
                            <p className="text-sm font-bold text-foreground tabular-nums">#{data.countryRank.toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            </div>
        </MagicCard>
    );
};

// ─── Error State ────────────────────────────────────────────
const ErrorState = ({ message }: { message: string }) => (
    <div className="flex items-center gap-3 p-4 rounded-xl border border-destructive/30 bg-destructive/5">
        <AlertCircle size={18} className="text-destructive shrink-0" />
        <p className="text-sm text-muted-foreground">{message}</p>
    </div>
);

// ─── Main Section ──────────────────────────────────────────
export const CPStatsSection = () => {
    const [data, setData] = useState<CPData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('/api/cp-stats');
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json = await res.json();
                setData(json);
            } catch (e) {
                setError((e as Error).message);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    return (
        <div className="w-full flex flex-col gap-6">
            <BlurFade delay={0.1} inView>
                <h2 className="text-2xl font-bold tracking-tight">
                    <Highlighter action="box" color="#f59e0b" strokeWidth={2} iterations={2} isView>
                        <span className="font-serif italic font-bold">Competitive Programming</span>
                    </Highlighter>
                </h2>
                <p className="text-sm text-muted-foreground mt-2">
                    Live stats from my competitive programming profiles
                </p>
            </BlurFade>

            {loading ? (
                <div className="flex flex-col gap-4">
                    <StatCardSkeleton />
                    <StatCardSkeleton />
                    <StatCardSkeleton />
                </div>
            ) : error ? (
                <ErrorState message={`Failed to load stats: ${error}`} />
            ) : (
                <div className="flex flex-col gap-5">
                    {data?.leetcode && (
                        <BlurFade delay={0.15} inView>
                            <LeetCodeCard data={data.leetcode} />
                        </BlurFade>
                    )}
                    {data?.codeforces && (
                        <BlurFade delay={0.25} inView>
                            <CodeforcesCard data={data.codeforces} />
                        </BlurFade>
                    )}

                    {/* CodeChef — hardcoded */}
                    <BlurFade delay={0.35} inView>
                        <CodeChefCard data={codechefData} />
                    </BlurFade>

                    {/* Show errors for individual platform failures */}
                    {data?.errors && data.errors.length > 0 && !data.leetcode && !data.codeforces && (
                        <ErrorState message="Could not fetch competitive programming stats. Please try again later." />
                    )}

                    {data && !data.leetcode && data.errors.some(e => e.includes('LeetCode')) && (
                        <BlurFade delay={0.15} inView>
                            <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card/50">
                                <SiLeetcode className="text-amber-500" size={20} />
                                <div>
                                    <p className="text-sm font-medium text-foreground">LeetCode</p>
                                    <p className="text-xs text-muted-foreground">Stats temporarily unavailable</p>
                                </div>
                            </div>
                        </BlurFade>
                    )}
                    {data && !data.codeforces && data.errors.some(e => e.includes('Codeforces')) && (
                        <BlurFade delay={0.25} inView>
                            <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card/50">
                                <SiCodeforces className="text-blue-500" size={20} />
                                <div>
                                    <p className="text-sm font-medium text-foreground">Codeforces</p>
                                    <p className="text-xs text-muted-foreground">Stats temporarily unavailable</p>
                                </div>
                            </div>
                        </BlurFade>
                    )}
                </div>
            )}
        </div>
    );
};
