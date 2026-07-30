"use client"
import { cn } from "@/lib/utils";

import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';
import { Home, User, Trophy, GraduationCap, Wrench, FolderOpen, Sun, Moon, FileText, Github, Linkedin, Mail, Code2, Twitter } from 'lucide-react';
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si';
import { Dock } from './Dock';
import { ConnectMenu } from './ConnectMenu';
import { GrungeOverlay } from './GrungeOverlay';
import { useThemeTransitionAnimation } from './themeAnimator';
import { DotPattern } from './ui/dot-pattern';
import { BlurFade } from './ui/blur-fade';
import { AnimatedGridPattern } from './ui/animated-grid-pattern';

import { AboutSection } from './sections/AboutSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { CPStatsSection } from './sections/CPStatsSection';
import { JourneySection } from './sections/JourneySection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { Footer } from './sections/Footer';
import { NavItem } from '../types';



// ─── Brand-Colored Social Links ─────────────────────────────
const GitHubIcon = () => (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" className="text-[#24292f] dark:text-white">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
);

const LeetCodeIcon = () => (
    <svg viewBox="0 0 24 24" width="28" height="28">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" fill="#FFA116" />
    </svg>
);

const XIcon = () => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="text-black dark:text-white">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const LinkedInIcon = () => (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="#0A66C2">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

const GmailIcon = () => (
    <svg viewBox="0 0 24 24" width="28" height="28">
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" fill="#EA4335" />
    </svg>
);

const socialLinks = [
    { icon: 'github', href: 'https://github.com/ruchir07', label: 'GitHub' },
    { icon: 'leetcode', href: 'https://leetcode.com/u/Ruchir73', label: 'LeetCode' },
    { icon: 'x', href: 'https://x.com/DhanawadeR20659', label: 'X' },
    { icon: 'linkedin', href: 'https://www.linkedin.com/in/ruchir-sharma-a9b4b5252/', label: 'LinkedIn' },
    { icon: 'gmail', href: 'mailto:ruchir.dhanawade@gmail.com', label: 'Email' },
];

export default function HomePage() {
    const [activeTab, setActiveTab] = useState('home');
    const { setTheme, resolvedTheme } = useTheme();
    const { startAnimationAndTransition } = useThemeTransitionAnimation();
    const [mounted, setMounted] = useState(false);
    const observerRef = useRef<IntersectionObserver | null>(null);

    useEffect(() => { setMounted(true); }, []);

    const isDark = mounted ? resolvedTheme === 'dark' : true;

    const navItems: NavItem[] = [
        { id: 'home', label: 'Home', icon: <Home className="w-full h-full p-1" /> },
        { id: 'about', label: 'About', icon: <User className="w-full h-full p-1" /> },
        { id: 'cpstats', label: 'CP Stats', icon: <Trophy className="w-full h-full p-1" /> },
        { id: 'education', label: 'Education', icon: <GraduationCap className="w-full h-full p-1" /> },
        { id: 'skills', label: 'Skills', icon: <Wrench className="w-full h-full p-1" /> },
        { id: 'projects', label: 'Projects', icon: <FolderOpen className="w-full h-full p-1" /> },
        { id: 'theme', label: mounted ? (resolvedTheme === 'dark' ? 'Light Mode' : 'Dark Mode') : 'Toggle Theme', icon: mounted && resolvedTheme === 'dark' ? <Sun className="w-full h-full p-1" /> : <Moon className="w-full h-full p-1" /> },
        { id: 'resume', label: 'Resume', icon: <FileText className="w-full h-full p-1" /> },
    ];

    const handleNavSelect = useCallback((id: string, e?: React.MouseEvent) => {
        if (id === 'theme') {
            const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
            startAnimationAndTransition(() => setTheme(newTheme), resolvedTheme as 'light' | 'dark', 'circle', e?.clientX, e?.clientY);
        } else if (id === 'resume') {
            window.open('https://drive.google.com/file/d/12vgX1k3qcb0Bn7v1uHUrZAIeMtPBP0s_/view?usp=sharing', '_blank');
        } else {
            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [resolvedTheme, setTheme, startAnimationAndTransition]);

    // Scroll spy
    useEffect(() => {
        const sections = ['home', 'about', 'experience', 'cpstats', 'education', 'skills', 'projects'];
        if (observerRef.current) observerRef.current.disconnect();
        observerRef.current = new IntersectionObserver(
            (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActiveTab(e.target.id); }); },
            { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
        );
        sections.forEach((id) => { const el = document.getElementById(id); if (el) observerRef.current?.observe(el); });
        return () => { observerRef.current?.disconnect(); };
    }, []);

    return (
        <div className="min-h-screen w-full relative transition-all duration-1000">
            {/* Grunge overlay for dark mode */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                {mounted && resolvedTheme === 'dark' && <GrungeOverlay opacity={0.08} />}
            </div>

            {/* Main content */}
            <main className="flex justify-center px-5 relative z-20">
                <DotPattern glowIntensity={0} gap={18} dotSize={2.2} />
                <div className="flex flex-col my-5 w-full max-w-2xl min-h-screen gap-10 pb-32">

                    {/* ═══════════════════════════════════════════════════════
                        HERO / PROFILE SECTION
                    ═══════════════════════════════════════════════════════ */}

                    {/* Full width animated grid background */}
                    <div className="absolute top-0 left-0 right-0 h-[400px] w-full overflow-hidden -z-10 [mask-image:linear-gradient(to_bottom,white,transparent)]">
                        <AnimatedGridPattern
                            numSquares={200}
                            maxOpacity={0.5}
                            duration={3}
                            repeatDelay={1}
                            className={cn(
                                "text-emerald-500/30",
                                "[mask-image:radial-gradient(900px_circle_at_center,white,transparent)]"
                            )}
                        />
                    </div>

                    <section id="home" className="pt-28">
                        <div className="flex flex-col items-center text-center">

                            {/* Profile Photo */}
                            <BlurFade delay={0.15}>
                                <motion.div
                                    className="relative z-10"
                                    initial={{ scale: 0.7, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.2, type: 'spring', stiffness: 180, damping: 14 }}
                                >
                                    {/* Gradient ring */}
                                    <div className="p-[3px] rounded-full bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-500 shadow-lg shadow-emerald-500/20">
                                        <div className={`w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden ${isDark ? 'bg-neutral-900' : 'bg-white'} p-[3px]`}>
                                            <div className="w-full h-full rounded-full bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 flex items-center justify-center">
                                                <span className="text-white text-3xl md:text-4xl font-bold select-none">R</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </BlurFade>

                            {/* Name */}
                            <BlurFade delay={0.25}>
                                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mt-5 tracking-tight text-foreground font-bold">
                                    Ruchir Dhanawade
                                </h1>
                            </BlurFade>

                            {/* Title */}
                            <BlurFade delay={0.3}>
                                <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-muted-foreground font-medium mt-2">
                                    Full-Stack Developer &amp; Competitive Programmer
                                </p>
                            </BlurFade>

                            {/* Description */}
                            <BlurFade delay={0.35}>
                                <p className="text-sm text-muted-foreground mt-4 max-w-md leading-relaxed">
                                    Computer Engineering student obsessed with how things work, how they break, and how to make them scale gracefully.
                                </p>
                            </BlurFade>

                            {/* Social Icons — brand colored */}
                            <BlurFade delay={0.4}>
                                <div className="flex items-center gap-4 mt-6">
                                    {socialLinks.map((link) => (
                                        <motion.a
                                            key={link.label}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="transition-opacity duration-200 hover:opacity-80"
                                            whileHover={{ scale: 1.1, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            aria-label={link.label}
                                        >
                                            {link.icon === 'github' && <GitHubIcon />}
                                            {link.icon === 'leetcode' && <LeetCodeIcon />}
                                            {link.icon === 'x' && <XIcon />}
                                            {link.icon === 'linkedin' && <LinkedInIcon />}
                                            {link.icon === 'gmail' && <GmailIcon />}
                                        </motion.a>
                                    ))}
                                </div>
                            </BlurFade>

                            {/* Status */}
                            <BlurFade delay={0.45}>
                                <div className="flex items-center gap-2 mt-4">
                                    <motion.div
                                        className="h-2 w-2 rounded-full bg-emerald-500"
                                        animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                    <span className="text-xs text-muted-foreground">Available for opportunities</span>
                                </div>
                            </BlurFade>
                        </div>
                    </section>

                    {/* Rest of sections */}
                    <section id="about">
                        <AboutSection />
                    </section>

                    <section id="experience">
                        <ExperienceSection />
                    </section>

                    <section id="cpstats">
                        <CPStatsSection />
                    </section>

                    <section id="education">
                        <JourneySection />
                    </section>

                    <section id="skills">
                        <SkillsSection />
                    </section>

                    <section id="projects">
                        <ProjectsSection />
                    </section>

                    <Footer />
                </div>
            </main>

            {/* Connect menu */}
            <ConnectMenu
                isDark={mounted ? resolvedTheme === 'dark' : true}
                toggleTheme={() => {
                    const newTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
                    startAnimationAndTransition(() => setTheme(newTheme), resolvedTheme as 'light' | 'dark', 'circle');
                }}
            />

            {/* Dock navigation */}
            <Dock items={navItems} activeId={activeTab} onSelect={handleNavSelect} />
        </div>
    );
}
