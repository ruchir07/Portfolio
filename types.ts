import React from 'react';

export interface NavItem {
    id: string;
    label: string;
    icon: React.ReactNode;
}

export interface Project {
    name: string;
    description: string;
    technologies: string[];
    url: string | null;
    github: string;
    backimage: string;
}

export interface Education {
    start?: string;
    end: string;
    title: string;
    description: string;
    place: string;
    institute: string;
    logoLink?: string;
    technologies: string[];
}

export interface CPPlatformStats {
    platform: 'LeetCode' | 'CodeChef' | 'Codeforces';
    profileUrl: string;
    currentRating: number;
    maxRating: number;
    totalSolved: number;
    // LeetCode specific
    easySolved?: number;
    mediumSolved?: number;
    hardSolved?: number;
    contestRating?: number;
}
