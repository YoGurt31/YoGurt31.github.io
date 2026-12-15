import { BriefcaseBusiness, GraduationCap, Users } from "lucide-react";

export const experienceCategories = [
    {
        id: "professional",
        name: "Professional",
        icon: BriefcaseBusiness,
    },
    {
        id: "leadership",
        name: "Leadership & Involvement",
        icon: Users,
    },
    {
        id: "education",
        name: "Education",
        icon: GraduationCap,
    },
];

export const experiences = {
    professional: [
        {
            title: "STEAM Instructor",
            organization: "Launch Math + Science Centers",
            logo: "/experience/LAUNCH.jpg",
            scale: 0.9,
            date: "January 2026 - June 2026",
            location: "Forest Hills, NY",
            description: "Delivering hands-on STEAM education through interactive lessons, technical activities, and project-based learning.",
            skills: [
                "Communication",
                "Curriculum Development",
                "Problem Solving",
                "STEM Education",
                "Teaching",
            ],
        },
        {
            title: "STEM Coach",
            organization: "Race Hub STEM Activity Center & Raceway",
            logo: "/experience/RACEHUB.jpg",
            scale: 1.0,
            date: "September 2025 - December 2025",
            location: "Syosset, NY",
            description: "Guiding students through robotics, engineering, programming, and hands-on technical challenges.",
            skills: [
                "Engineering",
                "Leadership",
                "Mentorship",
                "Robot Programming",
                "Robotics",
            ],
        },
    ],

    leadership: [
        {
            title: "Robotics Mentor",
            organization: "Benjamin N. Cardozo High School Robotics",
            logo: "/experience/CARDOZO.png",
            scale: 1.0,
            date: "December 2026 - Present",
            location: "Bayside, NY",
            description: "Volunteering as a robotics mentor, supporting students in technical development, engineering, programming, and collaborative problem solving.",
            skills: [
                "Engineering",
                "Mentorship",
                "Robotics",
                "Technical Leadership",
            ],
        },
        {
            title: "Robotics Mentor",
            organization: "Francis Lewis High School Robotics",
            logo: "/experience/FLHS.png",
            scale: 1.0,
            date: "September 2023 - Present",
            location: "Fresh Meadows, NY",
            description: "Mentoring student robotics teams and supporting technical development, robot programming, mechanical integration, and engineering project management.",
            skills: [
                "Mentorship",
                "Programming",
                "Project Management",
                "Robotics",
                "Technical Leadership",
            ],
        },
        {
            title: "Volunteer",
            organization: "FIRST Robotics",
            logo: "/experience/FIRST.webp",
            scale: 1.0,
            date: "",
            location: "Queens, NY",
            description: "Supporting the FIRST robotics community through volunteer involvement and promoting accessible, hands-on STEM education.",
            skills: [
                "Community Engagement",
                "Robotics",
                "STEM Education",
                "Teamwork",
                "Volunteering",
            ],
        },
    ],

    education: [
        {
            title: "Bachelor of Science in Mechanical Engineering",
            organization: "New York Institute of Technology",
            logo: "/experience/NYIT.jpg",
            scale: 2.0,
            date: "Fall 2026 – Spring 2029 (Expected)",
            location: "Old Westbury, NY",
            description: "Pursuing a Bachelor of Science with an Accelerated Master of Science in Mechanical Engineering with a Minor in Physics.",
            skills: [
                "Mechanical Engineering",
                "Physics",
            ],
            coursework: [
                {
                    title: "Credited Coursework",
                    courses: [
                        "Calculus I",
                        "Engineering Programming",
                        "General Physics I",
                    ],
                },
                {
                    title: "Fall 2026",
                    courses: [
                        "Calculus II",
                        "Communication for Technical Professions",
                        "Engineering Graphics",
                        "General Physics II",
                        "Technology and Global Issues",
                    ],
                },
                {
                    title: "Spring 2027 — Upcoming",
                    courses: [
                        "Calculus III",
                        "Engineering Chemistry I",
                        "Engineering Mechanics I (Statics)",
                        "Introduction to Computer-Aided Design",
                        "Introduction to Modern Physics",
                        "Modern Physics Lab",
                    ],
                },
            ],
        },
        {
            title: "Computer Science",
            organization: "Nassau Community College",
            logo: "/experience/NCC.jpg",
            scale: 1.5,
            date: "Fall 2025 – Spring 2026",
            location: "Garden City, NY",
            description: "Studied Computer Science and developed a foundation in programming, mathematics, and computational problem solving before transferring to New York Institute of Technology.",
            skills: [
                "Computer Science",
                "Mathematics",
                "Programming",
                "Problem Solving",
            ],
        },
    ],
};