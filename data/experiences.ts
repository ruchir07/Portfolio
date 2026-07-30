export interface Experience {
    company: string;
    role: string;
    start: string;
    end: string;
    logo: string;
    description: string;
    technologies: string[];
    type: 'internship' | 'full-time' | 'contract';
}

export const experiences: Experience[] = [
    {
        company: "MasterCard",
        role: "Software Engineer Intern",
        start: "May 2026",
        end: "July 2026",
        logo: "/images/mastercard_logo.png",
        description:
            "Built an AI-powered MCP server using FastAPI and FastMCP at Mastercard to automate internal T3 testing workflows. Reduced manual testing effort by 80% while implementing scalable APIs, authentication, and validation for reliable AI interactions.",
        technologies: ["Python", "FastAPI", "FastMCP","Docker",],
        type: "internship",
    },
    {
        company: "Kartavya Technology",
        role: "Software Engineer Intern",
        start: "Jan 2026",
        end: "April 2026",
        logo: "/images/kartavya_logo.png",
        description:
            "Worked as a Full Stack MERN Developer Intern at Kartavya Technologies, developing GharSe, a home-cooked food marketplace. Implemented end-to-end features using React, Node.js, Express.js, and MongoDB with secure authentication and RESTful APIs.",
        technologies: ["React", "Node.js", "TypeScript", "MongoDB", "Express"],
        type: "internship",
    },
];
