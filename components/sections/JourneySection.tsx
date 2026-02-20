"use client"

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlurFade } from '../ui/blur-fade';

import { Highlighter } from '../ui/highlighter';
import { educations } from '@/data/educations';
import { ChevronDown, MapPin } from 'lucide-react';
import { Badge } from '../ui/badge';

const EducationCard = ({ edu, index }: { edu: typeof educations[0]; index: number }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <BlurFade delay={0.1 + index * 0.08} inView>
            <motion.div
                className="relative flex gap-4 cursor-pointer group"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                {/* Timeline line */}
                <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-primary border-2 border-background shadow-md z-10" />
                    {index < educations.length - 1 && (
                        <div className="w-px flex-1 bg-border" />
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                    <div className="flex items-start justify-between">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold text-foreground text-sm">{edu.institute}</h3>
                            </div>
                            <p className="text-xs text-muted-foreground font-medium">{edu.title}</p>
                            <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                <span>{edu.start} - {edu.end}</span>
                                <span>·</span>
                                <span className="flex items-center gap-1">
                                    <MapPin size={10} />
                                    {edu.place}
                                </span>
                            </div>
                        </div>

                        <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="text-muted-foreground"
                        >
                            <ChevronDown size={16} />
                        </motion.div>
                    </div>

                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                className="overflow-hidden"
                            >
                                <p
                                    className="text-xs text-muted-foreground mt-3 leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: edu.description }}
                                />
                                {edu.technologies.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-3">
                                        {edu.technologies.map((tech) => (
                                            <Badge key={tech} variant="secondary" className="text-[10px] px-2 py-0.5">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </BlurFade>
    );
};

export const JourneySection = () => {
    return (
        <div className="w-full flex flex-col gap-6">
            <BlurFade delay={0.1} inView>
                <h2 className="text-2xl font-bold tracking-tight">
                    <Highlighter action="bracket" color="#10b981" strokeWidth={2.5} iterations={2} isView>
                        <span className="font-serif italic font-bold">Education</span>
                    </Highlighter>
                </h2>
            </BlurFade>

            <div className="flex flex-col">
                {educations.map((edu, index) => (
                    <EducationCard key={edu.title} edu={edu} index={index} />
                ))}
            </div>
        </div>
    );
};
