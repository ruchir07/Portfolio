"use client"

import React from 'react';
import { BlurFade } from '../ui/blur-fade';
import { Highlighter } from '../ui/highlighter';

import { languages, frameworksAndLibraries, databases, devTools, coreSubjects, Skill } from '@/data/skills';
import { IconCloud } from '../ui/Iconcloud';
import { Badge } from '../ui/badge';

const SkillGroup = ({ title, skills, delay }: { title: string; skills: Skill[]; delay: number }) => (
    <BlurFade delay={delay} inView>
        <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground tracking-wide uppercase">{title}</h3>
            <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <Badge
                        key={skill.name}
                        variant="secondary"
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium hover:bg-accent transition-colors cursor-default"
                    >
                        <span className="text-base">{skill.icon}</span>
                        {skill.name}
                    </Badge>
                ))}
            </div>
        </div>
    </BlurFade>
);

export const SkillsSection = () => {
    return (
        <div className="w-full flex flex-col gap-6">
            <BlurFade delay={0.1} inView>
                <h2 className="text-2xl font-bold tracking-tight">
                    <Highlighter action="circle" color="#0d9488" strokeWidth={2} iterations={2} isView>
                        <span className="font-serif italic font-bold">Core</span>
                    </Highlighter>
                </h2>
            </BlurFade>

            <BlurFade delay={0.15} inView>
                <div className="flex flex-wrap gap-2">
                    {coreSubjects.map((subject) => (
                        <Badge
                            key={subject.name}
                            variant="outline"
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium"
                        >
                            <span className="text-base">{subject.icon}</span>
                            {subject.name}
                        </Badge>
                    ))}
                </div>
            </BlurFade>

            <BlurFade delay={0.2} inView>
                <h2 className="text-2xl font-bold tracking-tight mt-4">
                    <Highlighter action="highlight" color="rgba(13, 148, 136, 0.25)" strokeWidth={2} isView>
                        <span className="font-serif italic font-bold">Skills</span>
                    </Highlighter>
                </h2>
            </BlurFade>

            <div className="space-y-6">
                <SkillGroup title="Languages" skills={languages} delay={0.25} />
                <SkillGroup title="Frameworks & Libraries" skills={frameworksAndLibraries} delay={0.3} />
                <SkillGroup title="Databases & Services" skills={databases} delay={0.35} />
                <SkillGroup title="Developer Tools" skills={devTools} delay={0.4} />
            </div>

            <BlurFade delay={0.45} inView>
                <div className="mt-4 flex justify-center">
                    <div className="w-full max-w-[400px] aspect-square">
                        <IconCloud />
                    </div>
                </div>
            </BlurFade>
        </div>
    );
};
