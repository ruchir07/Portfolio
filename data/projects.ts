import { Project } from '../types';

export const projects: Project[] = [
    {
        name: "BrainCache",
        description:
            "Built a <strong> full-stack productivity tool </strong> that allows users to capture, store, and categorize notes, files, and links.",
        technologies: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS","Cloudinary","GoogleOAuth"],
        url: "https://brain-cache-alpha.vercel.app/login",
        github: "https://github.com/ruchir07/BrainCache",
        backimage: "/images/braincache.png",
    },
    {
        name: "ChatPDF",
        description:
            "A <strong>RAG-powered AI assistant</strong> that lets you chat with your uploaded documents using <strong>vector embeddings</strong> for precise, context-aware answers.",
        technologies: ["Next.js", "PostgreSQL", "Drizzle", "Pinecone","AWS"],
        url: "https://chatpdf-umber-theta.vercel.app/",
        github: "https://github.com/ruchir07/chatpdf",
        backimage: "/images/chatpdf.png",
    },
    {
        name: "Pension Management System",
        description:
            "Built calculation algorithms for pension benefits using salary history, years of service, and scheme rules.",
        technologies: ["Express", "MongoDB", "React","Node.js","Tailwind CSS","JWT"],
        url: null,
        github: "https://github.com/ruchir07/Pension-Management-System",
        backimage: "",
    },
];
