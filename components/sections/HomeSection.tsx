"use client"

import React, { useMemo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BlurFade } from '../ui/blur-fade';
import { instrumentSerif } from '@/lib/utils';
import { Highlighter } from '../ui/highlighter';
import Magnet from '../ui/Magnet';
import { Github, Linkedin, Mail, ArrowDown, Twitter } from 'lucide-react';
import { useTheme } from 'next-themes';
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si';

// Mosaic Grid Background
const MosaicGrid = ({ isDark }: { isDark: boolean }) => {
    const cells = useMemo(() => {
        const result: { x: number; y: number; size: number; opacity: number; delay: number }[] = [];
        const cols = 40;
        const rows = 8;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                // ~35% chance to draw a cell
                const seed = Math.sin(r * 127.1 + c * 311.7) * 43758.5453;
                const rng = seed - Math.floor(seed);
                if (rng > 0.35) continue;

                const sizeSeed = Math.sin(r * 269.3 + c * 183.1) * 23421.631;
                const sizeRng = sizeSeed - Math.floor(sizeSeed);
                const size = sizeRng > 0.7 ? 2 : 1;

                const opacitySeed = Math.sin(r * 412.7 + c * 587.3) * 91827.3;
                const opacityRng = opacitySeed - Math.floor(opacitySeed);

                result.push({
                    x: c,
                    y: r,
                    size,
                    opacity: 0.15 + opacityRng * 0.65,
                    delay: (c + r) * 0.02,
                });
            }
        }
        return result;
    }, []);

    const cellPx = 22;
    const gap = 4;

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <svg className="w-full h-full" viewBox={`0 0 ${40 * (cellPx + gap)} ${8 * (cellPx + gap)}`} preserveAspectRatio="xMidYMid slice">
                {cells.map((cell, i) => (
                    <motion.rect
                        key={i}
                        x={cell.x * (cellPx + gap)}
                        y={cell.y * (cellPx + gap)}
                        width={cell.size * cellPx + (cell.size - 1) * gap}
                        height={cell.size * cellPx + (cell.size - 1) * gap}
                        rx={3}
                        fill={isDark ? '#4ade80' : '#22c55e'}
                        opacity={0}
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: cell.opacity * (isDark ? 0.25 : 0.4), scale: 1 }}
                        transition={{
                            delay: cell.delay,
                            duration: 0.6,
                            ease: 'easeOut',
                        }}
                    />
                ))}
            </svg>
            {/* Fade edges */}
            <div className={`absolute inset-0 ${isDark
                ? 'bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(10,10,10)_75%)]'
                : 'bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(250,250,250)_75%)]'
                }`}
            />
        </div>
    );
};

export const HomeSection = () => {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const isDark = mounted ? resolvedTheme === 'dark' : true;

    const socialLinks = [
        { icon: <Github size={20} />, href: 'https://github.com/ruchir07', label: 'GitHub' },
        { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/ruchirdhanawade', label: 'LinkedIn' },
        { icon: <Twitter size={20} />, href: 'https://x.com/DhanawadeR20659', label: 'X' },
        { icon: <Mail size={20} />, href: 'mailto:ruchir.dhanawade@gmail.com', label: 'Email' },
        { icon: <SiLeetcode size={18} />, href: 'https://leetcode.com/Ruchir73/', label: 'LeetCode' },
        { icon: <SiCodechef size={18} />, href: 'https://codechef.com/ruchir_73', label: 'CodeChef' },
        { icon: <SiCodeforces size={18} />, href: 'https://codeforces.com/ruchir_73', label: 'Codeforces' },
    ];

    return (
        <div className="flex flex-col gap-8">
            {/* Hero Banner with Mosaic Grid */}
            <BlurFade delay={0.05}>
                <div className="relative w-full rounded-2xl overflow-hidden border border-border bg-card/30 backdrop-blur-sm">
                    {/* Mosaic background */}
                    <div className="relative h-44 md:h-52">
                        <MosaicGrid isDark={isDark} />

                        {/* Subtle grid overlay */}
                        <div
                            className="absolute inset-0 opacity-[0.04]"
                            style={{
                                backgroundImage: `linear-gradient(${isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.15)'} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.15)'} 1px, transparent 1px)`,
                                backgroundSize: '26px 26px',
                            }}
                        />

                        {/* Large faded text watermark */}
                        <div className="absolute right-6 bottom-4 text-[5rem] md:text-[7rem] font-bold leading-none tracking-tighter select-none pointer-events-none"
                            style={{ color: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }}
                        >
                            DEV
                        </div>
                    </div>

                    {/* Profile Photo + Info */}
                    <div className="relative px-6 pb-6">
                        {/* Profile Photo - overlapping the banner */}
                        <div className="-mt-16 mb-4">
                            <motion.div
                                className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 shadow-xl"
                                style={{
                                    borderColor: isDark ? 'rgb(24,24,27)' : 'rgb(255,255,255)',
                                }}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 15 }}
                            >
                                {/* Gradient ring behind photo */}
                                <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 opacity-50 blur-sm" />
                                {/* Profile photo */}
                                <div className="relative w-full h-full rounded-full bg-emerald-500/10 flex items-center justify-center overflow-hidden">
                                    <img
                                        src="/profile.png"
                                        alt="Ruchir Dhanawade"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </motion.div>
                        </div>

                        {/* Name and Title */}
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                                    <span className={`${instrumentSerif.className} italic font-normal text-3xl md:text-4xl`}>
                                        Ruchir
                                    </span>
                                </h1>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Full Stack Developer · Competitive Programmer
                                </p>
                                <div className="flex items-center gap-2 mt-2">
                                    <motion.div
                                        className="h-2 w-2 rounded-full bg-green-500"
                                        animate={{ scale: [1, 1.3, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                    <span className="text-xs text-muted-foreground">Available for opportunities</span>
                                </div>
                            </div>

                            {/* Social Icons */}
                            <div className="flex items-center gap-2 flex-wrap">
                                {socialLinks.map((link) => (
                                    <Magnet key={link.label} padding={30} magnetStrength={4}>
                                        <motion.a
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/20 hover:bg-accent transition-all duration-200"
                                            whileHover={{ scale: 1.1, y: -2 }}
                                            whileTap={{ scale: 0.9 }}
                                            aria-label={link.label}
                                        >
                                            {link.icon}
                                        </motion.a>
                                    </Magnet>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </BlurFade>

            {/* CTA Buttons */}
            <BlurFade delay={0.3}>
                <div className="flex items-center gap-3">
                    <Magnet padding={50} magnetStrength={3}>
                        <motion.button
                            onClick={() => {
                                const element = document.getElementById('cpstats');
                                if (element) element.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground font-medium text-sm shadow-lg hover:shadow-xl transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View My Stats
                            <ArrowDown size={14} />
                        </motion.button>
                    </Magnet>

                    <Magnet padding={50} magnetStrength={3}>
                        <motion.a
                            href="https://drive.google.com/your-resume-link"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-foreground font-medium text-sm backdrop-blur-md hover:bg-accent transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Resume
                        </motion.a>
                    </Magnet>
                </div>
            </BlurFade>
        </div>
    );
};
