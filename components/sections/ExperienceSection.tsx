"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { BlurFade } from '../ui/blur-fade';
import { Highlighter } from '../ui/highlighter';
import { Badge } from '../ui/badge';
import { experiences } from '@/data/experiences';
import { ChevronRight, MapPin } from 'lucide-react';

// Per-company accent colours (used for the glow & duration chip)
const COMPANY_COLORS: Record<string, { glow: string; chip: string; text: string }> = {
    MasterCard: {
        glow: 'rgba(235, 66, 53, 0.22)',
        chip: 'rgba(235, 66, 53, 0.12)',
        text: '#eb4235',
    },
    'Kartavya Technology': {
        glow: 'rgba(99, 102, 241, 0.22)',
        chip: 'rgba(99, 102, 241, 0.12)',
        text: '#6366f1',
    },
};

const fallbackColor = {
    glow: 'rgba(99,102,241,0.18)',
    chip: 'rgba(99,102,241,0.10)',
    text: '#6366f1',
};

const ExperienceRow = ({
    exp,
    index,
}: {
    exp: (typeof experiences)[0];
    index: number;
}) => {
    const [open, setOpen] = useState(false);
    const color = COMPANY_COLORS[exp.company] ?? fallbackColor;

    return (
        <BlurFade delay={0.08 + index * 0.12} inView>
            <motion.div
                layout
                className="relative w-full cursor-pointer select-none"
                onClick={() => setOpen(!open)}
            >
                {/* Separator line above each entry (except first) */}
                {index > 0 && (
                    <div className="h-px w-full bg-border/40 mb-6" />
                )}

                <div className="flex items-start gap-5 group">

                    {/* ── Logo bubble ── */}
                    <motion.div
                        className="relative flex-shrink-0 w-14 h-14 rounded-2xl bg-white overflow-hidden"
                        whileHover={{ scale: 1.06 }}
                        animate={{
                            boxShadow: open
                                ? `0 0 0 1.5px ${color.text}33, 0 8px 28px ${color.glow}`
                                : `0 2px 10px rgba(0,0,0,0.10)`,
                        }}
                        transition={{
                            default: { type: 'spring', stiffness: 300, damping: 22 },
                            boxShadow: { duration: 0.3 },
                        }}
                    >
                        <Image
                            src={exp.logo}
                            alt={`${exp.company} logo`}
                            fill
                            className="object-contain p-2"
                            sizes="56px"
                        />
                    </motion.div>

                    {/* ── Text block ── */}
                    <div className="flex-1 min-w-0">

                        {/* Row 1: company name + chevron */}
                        <div className="flex items-center justify-between gap-2">
                            <h3 className="font-bold text-base text-foreground tracking-tight leading-tight">
                                {exp.company}
                            </h3>

                            <motion.div
                                animate={{ rotate: open ? 90 : 0 }}
                                transition={{ duration: 0.22, ease: 'easeInOut' }}
                                className="text-muted-foreground/50 group-hover:text-muted-foreground transition-colors flex-shrink-0"
                            >
                                <ChevronRight size={15} />
                            </motion.div>
                        </div>

                        {/* Row 2: role */}
                        <p className="text-sm text-muted-foreground mt-0.5 font-medium">
                            {exp.role}
                        </p>

                        {/* Row 3: date chip + type */}
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                            <span
                                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                                style={{
                                    background: color.chip,
                                    color: color.text,
                                }}
                            >
                                {exp.start} – {exp.end}
                            </span>
                            <span className="text-[11px] text-muted-foreground/50 uppercase tracking-widest">
                                {exp.type}
                            </span>
                        </div>

                        {/* ── Expandable area ── */}
                        <AnimatePresence initial={false}>
                            {open && (
                                <motion.div
                                    key="details"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                                    className="overflow-hidden"
                                >
                                    {/* Subtle divider */}
                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        exit={{ scaleX: 0 }}
                                        transition={{ duration: 0.3, delay: 0.05 }}
                                        className="mt-4 mb-3 h-px origin-left"
                                        style={{
                                            background: `linear-gradient(to right, ${color.text}44, transparent)`,
                                        }}
                                    />

                                    {/* Description */}
                                    <p
                                        className="text-xs text-muted-foreground leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: exp.description }}
                                    />

                                    {/* Tech badges */}
                                    {exp.technologies.length > 0 && (
                                        <motion.div
                                            className="flex flex-wrap gap-1.5 mt-3"
                                            initial={{ opacity: 0, y: 4 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.15, duration: 0.25 }}
                                        >
                                            {exp.technologies.map((tech) => (
                                                <Badge
                                                    key={tech}
                                                    variant="secondary"
                                                    className="text-[10px] px-2 py-0.5"
                                                >
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </motion.div>
                                    )}

                                    {/* Spacer */}
                                    <div className="h-2" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </motion.div>
        </BlurFade>
    );
};

export const ExperienceSection = () => {
    return (
        <div className="w-full flex flex-col gap-6">
            {/* Section heading */}
            <BlurFade delay={0.05} inView>
                <h2 className="text-2xl font-bold tracking-tight">
                    <Highlighter
                        action="underline"
                        color="#6366f1"
                        strokeWidth={2.5}
                        iterations={3}
                        isView
                    >
                        <span className="font-serif italic font-bold">Experience</span>
                    </Highlighter>
                </h2>
            </BlurFade>

            {/* Entries */}
            <div className="flex flex-col gap-6">
                {experiences.map((exp, index) => (
                    <ExperienceRow key={exp.company + exp.start} exp={exp} index={index} />
                ))}
            </div>
        </div>
    );
};
