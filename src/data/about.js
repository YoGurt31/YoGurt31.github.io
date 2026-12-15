import { Atom, Cog, GraduationCap } from "lucide-react";

export const aboutMe = {
    headshot: "/about/Headshot.png",
    resume: "/about/Resume.pdf",
    roles: [
        "Engineer",
        "Developer",
        "Maker",
    ],
    biography: [
        "I'm a Mechanical Engineering student at New York Institute of Technology (Old Westbury) with a background in Computer Science and a passion for technology and innovation.",
        "My interests lie in mechanical design, robotics, software, and manufacturing. I enjoy taking ideas from concept to reality through design, experimentation, and hands-on prototyping.",
        "I'm constantly exploring new technologies, developing new skills, and applying what I learn to real-world challenges.",
    ],
    interests: [
        "Mechanical Engineering",
        "Computer Science",
        "Robotics",
        "Fabrication",
        "Automation",
    ],
    education: [
        {
            label: "Education", value: "New York Institute of Technology", icon: GraduationCap,
        },
        {
            label: "Major", value: "Mechanical Engineering", icon: Cog,
        },
        {
            label: "Minor", value: "Physics", icon: Atom,
        },
    ],
};