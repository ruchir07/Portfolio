"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BlurFade } from '../ui/blur-fade';
import { Github, Linkedin, Mail, Heart, FileText } from 'lucide-react';
import Magnet from '../ui/Magnet';

export const Footer = () => {
    const [time, setTime] = useState<string>('');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: true,
                    timeZone: 'Asia/Kolkata'
                })
            );
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const socialLinks = [
        { icon: <Github size={20} />, href: 'https://github.com/ruchir07', label: 'GitHub' },
        { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/ruchirdhanawade', label: 'LinkedIn' },
        { icon: <Mail size={20} />, href: 'mailto:ruchir.dhanawade@gmail.com', label: 'Email' },
    ];

    return (
        <BlurFade delay={0.1} inView>
            <footer className="w-full py-12 border-t border-border">
                <div className="flex flex-col items-center gap-8">
                    {/* Social Links */}
                    <div className="flex items-center gap-6">
                        {socialLinks.map((link) => (
                            <Magnet key={link.label} padding={40} magnetStrength={3}>
                                <motion.a
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300"
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.9 }}
                                    aria-label={link.label}
                                >
                                    {link.icon}
                                </motion.a>
                            </Magnet>
                        ))}

                        <div className="h-6 w-px bg-border" />

                        <Magnet padding={40} magnetStrength={3}>
                            <motion.a
                                href="https://drive.google.com/file/d/1IAHg6PGLGMq095PjjW5N56qjJNKDoHIl/view?usp=sharing"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all duration-300 text-sm font-medium"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <FileText size={16} />
                                Resume
                            </motion.a>
                        </Magnet>
                    </div>

                    {/* Clock & Copyright */}
                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="text-sm text-muted-foreground font-mono" suppressHydrationWarning>
                            {time ? `${time} IST` : '\u00A0'}
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                            © 2026 Ruchir Dhanawade
                        </p>
                    </div>
                </div>
            </footer>
        </BlurFade>
    );
};
