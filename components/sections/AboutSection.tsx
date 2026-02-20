"use client"

import React from 'react';
import { BlurFade } from '../ui/blur-fade';
import { Highlighter } from '../ui/highlighter';


export const AboutSection = () => {
    return (
        <div className="w-full flex flex-col gap-4">
            <BlurFade delay={0.1} inView>
                <h2 className="text-2xl font-bold tracking-tight">
                    <Highlighter action="underline" color="#6366f1" strokeWidth={2.5} iterations={3} isView>
                        <span className="font-serif italic font-bold">About</span>
                    </Highlighter>
                </h2>
            </BlurFade>

            <BlurFade delay={0.2} inView>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    I&apos;m a Computer Engineering undergrad passionate about building scalable systems and solving complex problems.
                    Beyond academics, I&apos;m a dedicated{' '}
                    <Highlighter action="highlight" color="rgba(99, 102, 241, 0.2)" isView>
                        competitive programmer
                    </Highlighter>{' '}
                    with hundreds of problems solved across platforms like LeetCode, CodeChef, and Codeforces.
                    I design and engineer{' '}
                    <Highlighter action="underline" color="#6366f1" strokeWidth={1.5} isView>
                        full-stack applications
                    </Highlighter>{' '}
                    with a strong emphasis on clean architecture and maintainable systems.Driven by curiosity and rigor, I enjoy breaking problems down and rebuilding solutions that scale in the real world.
                </p>
            </BlurFade>
        </div>
    );
};
