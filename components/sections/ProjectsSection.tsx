"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlurFade } from '../ui/blur-fade';
import { Highlighter } from '../ui/highlighter';

import { projects } from '@/data/projects';
import { Badge } from '../ui/badge';
import { ExternalLink, Github, ChevronDown } from 'lucide-react';

const VISIBLE_COUNT = 3;

// ─── Project Card ──────────────────────────────────────────
const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
    return (
        <BlurFade delay={0.1 + index * 0.08} inView>
            <div className="group relative rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-border hover:shadow-lg hover:shadow-black/5 dark:hover:shadow-black/20">
                <div className="flex flex-col sm:flex-row">
                    {/* Preview Image */}
                    <div className="relative sm:w-[45%] h-48 sm:h-auto overflow-hidden bg-secondary/30">
                        {project.backimage ? (
                            <img
                                src={project.backimage}
                                alt={`${project.name} preview`}
                                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                        ) : (
                            /* Placeholder gradient when no image */
                            <div className="w-full h-full min-h-[180px] bg-gradient-to-br from-secondary/60 via-secondary/30 to-secondary/50 flex items-center justify-center">
                                <div className="flex flex-col items-center gap-2 text-muted-foreground/40">
                                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="18" height="18" rx="2" />
                                        <circle cx="8.5" cy="8.5" r="1.5" />
                                        <path d="m21 15-5-5L5 21" />
                                    </svg>
                                    <span className="text-[10px] font-medium uppercase tracking-wider">Preview</span>
                                </div>
                            </div>
                        )}
                        {/* Subtle overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 flex flex-col justify-between gap-3">
                        {/* Header: Title + Links */}
                        <div>
                            <div className="flex items-start justify-between mb-2">
                                <h3 className="font-semibold text-foreground text-base leading-tight">{project.name}</h3>
                                <div className="flex items-center gap-1 shrink-0 ml-3">
                                    {project.url && (
                                        <motion.a
                                            href={project.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
                                            whileHover={{ scale: 1.1, y: -1 }}
                                            whileTap={{ scale: 0.9 }}
                                            aria-label={`Visit ${project.name}`}
                                        >
                                            <ExternalLink size={15} />
                                        </motion.a>
                                    )}
                                    <motion.a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
                                        whileHover={{ scale: 1.1, y: -1 }}
                                        whileTap={{ scale: 0.9 }}
                                        aria-label={`GitHub repo for ${project.name}`}
                                    >
                                        <Github size={15} />
                                    </motion.a>
                                </div>
                            </div>

                            {/* Description */}
                            <div
                                className="text-xs text-muted-foreground leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: project.description }}
                            />
                        </div>

                        {/* Tech Badges */}
                        <div className="flex flex-wrap gap-1.5 mt-1">
                            {project.technologies.map((tech) => (
                                <Badge
                                    key={tech}
                                    variant="secondary"
                                    className="text-[10px] px-2.5 py-0.5 font-medium rounded-full"
                                >
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </BlurFade>
    );
};

// ─── Projects Section ──────────────────────────────────────
export const ProjectsSection = () => {
    const [showAll, setShowAll] = useState(false);
    const hasMore = projects.length > VISIBLE_COUNT;
    const visibleProjects = showAll ? projects : projects.slice(0, VISIBLE_COUNT);
    const hiddenCount = projects.length - VISIBLE_COUNT;

    return (
        <div className="w-full flex flex-col gap-6">
            {/* Header */}
            <BlurFade delay={0.1} inView>
                <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold tracking-tight">
                        <Highlighter action="underline" color="#e11d48" strokeWidth={2} iterations={3} isView>
                            <span className="font-serif italic font-bold">Projects</span>
                        </Highlighter>
                    </h2>
                </div>
            </BlurFade>

            {/* Project Cards */}
            <div className="flex flex-col gap-5">
                {visibleProjects.map((project, index) => (
                    <ProjectCard key={project.name} project={project} index={index} />
                ))}

                {/* Expanded projects with animation */}
                <AnimatePresence>
                    {showAll && projects.slice(VISIBLE_COUNT).map((project, index) => (
                        <motion.div
                            key={project.name}
                            initial={{ opacity: 0, y: 20, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: -10, height: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                            <ProjectCard project={project} index={VISIBLE_COUNT + index} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Show More / Show Less Button */}
            {hasMore && (
                <BlurFade delay={0.3} inView>
                    <div className="flex justify-center pt-2">
                        <motion.button
                            onClick={() => setShowAll(!showAll)}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-border/60 bg-card/50 backdrop-blur-sm text-sm text-muted-foreground hover:text-foreground hover:border-border hover:bg-accent/50 transition-all duration-200"
                            whileHover={{ scale: 1.02, y: -1 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {showAll ? (
                                <>Show less</>
                            ) : (
                                <>View all {projects.length} projects</>
                            )}
                            <motion.div
                                animate={{ rotate: showAll ? 180 : 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <ChevronDown size={16} />
                            </motion.div>
                        </motion.button>
                    </div>
                </BlurFade>
            )}
        </div>
    );
};
