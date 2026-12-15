import { Code2, Cog, Cpu, LayoutGrid, Printer } from "lucide-react";

export const projectCategories = [
    {
        id: "all",
        name: "All Projects",
        icon: LayoutGrid,
    },
    {
        id: "engineering",
        name: "Engineering",
        icon: Cog,
    },
    {
        id: "fabrication",
        name: "Fabrication",
        icon: Printer,
    },
    {
        id: "robotics",
        name: "Robotics & Electronics",
        icon: Cpu,
    },
    {
        id: "software",
        name: "Software",
        icon: Code2,
    },
];

export const projectStatuses = {
    planned: {
        name: "Planned",
        style: "border-gray-400/20 bg-gray-400/10 text-gray-400",
        dot: "bg-gray-400",
    },
    development: {
        name: "In Development",
        style: "border-blue-400/20 bg-blue-400/10 text-blue-400",
        dot: "bg-blue-400",
    },
    prototyping: {
        name: "Prototyping",
        style: "border-amber-400/20 bg-amber-400/10 text-amber-400",
        dot: "bg-amber-400",
    },
    completed: {
        name: "Completed",
        style: "border-green-400/20 bg-green-400/10 text-green-400",
        dot: "bg-green-400",
    },
    live: {
        name: "Live",
        style: "border-teal-400/20 bg-teal-400/10 text-teal-400",
        dot: "bg-teal-400",
    },
    paused: {
        name: "On Hold",
        style: "border-purple-400/20 bg-purple-400/10 text-purple-400",
        dot: "bg-purple-400",
    },
};

export const projects = [
    {
        id: "gurtech-portfolio",
        title: "GurTech Portfolio",
        description: "A responsive personal portfolio showcasing my engineering journey, technical skills, professional experience, and projects.",
        categories: [
            "software",
        ],
        status: "live",
        image: "/projects/GURTECH.png",
        technologies: [
            "Git",
            "GitHub Pages",
            "JavaScript",
            "Motion",
            "React",
            "Tailwind CSS",
            "Vite",
        ],
        github: "https://github.com/YoGurt31/YoGurt31.github.io",
        website: "https://yogurt31.github.io/",
        page: "",
    },
];