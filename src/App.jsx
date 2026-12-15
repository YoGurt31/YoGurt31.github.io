import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
    ArrowUpRight,
    Atom,
    Award,
    Boxes,
    BrainCircuit,
    BriefcaseBusiness,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Code2,
    Cog,
    Cpu,
    FileCheck,
    FileText,
    FolderPlus,
    GraduationCap,
    Headphones,
    IdCard,
    LayoutGrid,
    Mail,
    Menu,
    Monitor,
    Mouse,
    Palette,
    Printer,
    Users,
    Wrench,
    X,
} from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const navigation = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "My Setup", href: "#setup" },
    { name: "My Workshop", href: "#workshop" },
    { name: "Connect", href: "#connect" },
];

const aboutMe = {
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

const skillCategories = [
    {
        name: "Engineering & Design",
        icon: Cog,
        skills: [
            "3D Modeling",
            "AutoCAD",
            "Autodesk Fusion",
            "Blender",
            "CAD/CAM",
            "MATLAB",
            "Mechanical Design",
            "Mechanical Engineering",
            "Product Development",
            "Simscape",
            "Simulink",
            "Stateflow",
        ],
    },
    {
        name: "Manufacturing & Fabrication",
        icon: Printer,
        skills: [
            "3D Printing",
            "Additive Manufacturing",
            "CNC Machining",
            "Digital Fabrication",
            "Mechanical Assembly",
            "Power Tools",
            "Rapid Prototyping",
            "Testing & Validation",
        ],
    },
    {
        name: "Programming & Software",
        icon: Code2,
        skills: [
            "Amazon Web Services (AWS)",
            "C++",
            "CSS",
            "Debugging & Troubleshooting",
            "Git",
            "GitHub",
            "HTML",
            "Java",
            "JavaScript",
            "Python",
            "React",
            "SQL",
            "Tailwind CSS",
            "Web Development",
        ],
    },
    {
        name: "Robotics & Mechatronics",
        icon: Cpu,
        skills: [
            "Autonomous Systems",
            "Computer Vision",
            "Control Systems",
            "Drivetrains & Gearing",
            "Path Following",
            "Pure Pursuit",
            "Robot Programming",
            "Robotics",
            "Sensor Integration",
            "System Integration",
            "Telemetry & Logging",
        ],
    },
    {
        name: "Data Science & AI",
        icon: BrainCircuit,
        skills: [
            "Artificial Intelligence",
            "Data Analysis",
            "Data Science",
            "Data Visualization",
            "Generative AI",
            "Machine Learning",
        ],
    },
    {
        name: "Creative & Digital Design",
        icon: Palette,
        skills: [
            "Adobe Creative Cloud",
            "Digital Design",
            "Figma",
            "UI/UX Design",
            "Wireframing",
        ],
    },
    {
        name: "Leadership & Management",
        icon: Users,
        skills: [
            "Communication",
            "Curriculum Development",
            "Entrepreneurship",
            "Problem Solving",
            "Process Improvement",
            "Product Management",
            "Project Management",
            "STEM Education",
            "Teaching & Mentorship",
            "Team Collaboration",
            "Team Management",
            "Technical Leadership",
        ],
    },
    {
        name: "Productivity & Operations",
        icon: BriefcaseBusiness,
        skills: [
            "Google Workspace",
            "Inventory Management",
            "Microsoft Office 365",
            "Project Planning",
            "Quality Assurance",
            "Technical Documentation",
        ],
    },
];

const projectCategories = [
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

const projectStatuses = {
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

const projects = [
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

function ProjectCard({project}) {
    const [imageAvailable, setImageAvailable] = useState(true);

    const status = projectStatuses[project.status] || projectStatuses.planned;

    const categories = projectCategories.filter(
        (category) => project.categories.includes(category.id)
    );

    const ProjectIcon = categories[0]?.icon || FolderPlus;

    return (
        <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-surface transition-colors duration-300 hover:border-primary">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-background">
                {project.image && imageAvailable ? (
                    <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageAvailable(false)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3">
                        <ProjectIcon
                            size={48}
                            strokeWidth={1.25}
                            className="text-secondary"
                        />

                        <span className="text-xs uppercase tracking-widest text-secondary">
                            {project.status === "planned"
                                ? "Concept / Planning"
                                : "Project Preview"}
                        </span>
                    </div>
                )}

                <div className="absolute right-3 top-3 rounded-lg bg-background/90 p-1 backdrop-blur-sm">
                    <span
                        className={`flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-xs font-medium ${status.style}`}
                    >
                        <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`}/>

                        {status.name}
                    </span>
                </div>
            </div>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                        <span
                            key={category.id}
                            className="rounded-md border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-accent"
                        >
                            {category.name}
                        </span>
                    ))}
                </div>

                <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
                    {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-secondary">
                    {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies?.map((technology) => (
                        <span
                            key={technology}
                            className="rounded-md border border-white/10 bg-background px-2.5 py-1 text-xs text-secondary"
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                <div className="mt-auto pt-6">
                    <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                        {project.page ? (
                            <a
                                href={project.page}
                                className="flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                            >
                                View Project

                                <ArrowUpRight size={16}/>
                            </a>
                        ) : project.website ? (
                            <a
                                href={project.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                            >
                                Visit Website

                                <ArrowUpRight size={16}/>
                            </a>
                        ) : (
                            <span className="text-xs text-secondary">
                                Project documentation coming soon
                            </span>
                        )}

                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${project.title} GitHub repository`}
                                className="ml-auto flex items-center gap-2 text-sm text-secondary transition-colors hover:text-foreground"
                            >
                                <FaGithub size={18}/>
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}

function UpcomingProjectCard() {
    return (
        <div className="flex h-full min-h-[340px] flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-background/50 p-8 text-center">
            <FolderPlus
                size={42}
                strokeWidth={1.25}
                className="text-secondary"
            />

            <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                More Projects Coming Soon
            </h3>
        </div>
    );
}

const certificationCategories = [
    { id: "general", name: "General", icon: Award },
    {
        id: "engineering", name: "Engineering", icon: Cog
    },
    { id: "computing", name: "Computing", icon: Code2 },
    { id: "other", name: "Other", icon: IdCard },
];

const certifications = [
    {
        name: "MATLAB Onramp",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "Simulink Onramp",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "Simscape Onramp",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "Control Design Onramp with Simulink",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "Stateflow Onramp",
        issuer: "MathWorks",
        category: "engineering",
        type: "Course Certificate",
    },
    {
        name: "AI Engineer for Data Scientists Associate",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "Associate Data Scientist",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "Python Developer Associate",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "Python Data Associate",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "SQL Associate",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "AI Fundamentals",
        issuer: "DataCamp",
        category: "computing",
        type: "Certification",
    },
    {
        name: "Intro to Machine Learning",
        issuer: "Kaggle",
        category: "computing",
        type: "Course Certificate",
    },
    {
        name: "Lean Six Sigma White Belt",
        issuer: "Council for Six Sigma Certification",
        category: "other",
        type: "Certification",
    },
];

const setupCategories = [
    {
        id: "computer",
        name: "Computer",
        icon: Monitor,
        items: [
            { type: "Motherboard", brand: "ASUS", model: "ROG Maximus Z790 Dark Hero" },
            {
                type: "Processor", brand: "Intel", model: "Core i9-14900K"
            },
            { type: "Graphics Card", brand: "GIGABYTE", model: "GeForce RTX 4060 Ti Eagle OC 8G" },
            {
                type: "Memory", brand: "CORSAIR", model: "VENGEANCE RGB DDR5 32GB (2×16GB)"
            },
            { type: "Storage", brand: "Samsung", model: "990 EVO 1TB NVMe SSD" },
            {
                type: "Power Supply", brand: "ASUS", model: "ROG Thor 850W Platinum II"
            },
            { type: "CPU Cooler", brand: "NZXT", model: "Kraken 280mm AIO" },
            {
                type: "Case", brand: "NZXT", model: "H5 Elite Compact ATX"
            },
            { type: "Operating System", brand: "Microsoft", model: "Windows 11" },
            {
                type: "Internet", brand: "Verizon", model: "Fios 1 Gig (1000 Mbps Up/Down)"
            },
        ],
    },
    {
        id: "peripherals",
        name: "Peripherals",
        icon: Mouse,
        items: [
            {
                type: "Monitor", brand: "ASUS", model: 'TUF Gaming VG32VQ1B — 32" 1440p HDR Curved'
            },
            { type: "Primary Mouse", brand: "Logitech", model: "G305" },
            {
                type: "Secondary Mouse", brand: "Logitech", model: "MX Master 4"
            },
            { type: "Keyboard", brand: "Logitech", model: "G413 SE Full-Size" },
            {
                type: "Webcam", brand: "Logitech", model: "Brio 4K"
            },
            { type: "USB-C Hub", brand: "Anker", model: "10-in-1 Desktop USB-C Hub" },
        ],
    },
    {
        id: "audio",
        name: "Audio",
        icon: Headphones,
        items: [
            { type: "Headphones", brand: "Sony", model: "WH-1000XM5" },
        ],
    },
];

const workshopCategories = [
    {
        id: "fabrication",
        name: "Digital Fabrication",
        icon: Printer,
        items: [
            { type: "3D Printer", brand: "Bambu Lab", model: "H2C" },
            {
                type: "Hotend System", brand: "Bambu Lab", model: "Vortek"
            },
            { type: "Filament Management", brand: "Bambu Lab", model: "AMS 2 Pro" },
            {
                type: "High-Temperature Drying", brand: "Bambu Lab", model: "AMS HT"
            },
            { type: "Digital Cutting", brand: "Bambu Lab", model: "Cutting Module" },
        ],
    },
    {
        id: "tools",
        name: "Tools & Assembly",
        icon: Wrench,
        items: [
            { type: "Digital Caliper", brand: "Jiavarry", model: "6-inch / 150 mm" },
            {
                type: "Heat Gun", brand: "SEEKONE", model: "350W Mini Heat Gun"
            },
            { type: "Needle Files", brand: "Generic", model: "6-Piece Carbon Steel Mini Set" },
            {
                type: "Wire Stripper", brand: "Mr. Pen", model: "Wire Stripper"
            },
        ],
    },
    {
        id: "electronics",
        name: "Electronics & Mechatronics",
        icon: Cpu,
        items: [
            {
                type: "NFC Tags", brand: "Generic", model: "NFC Sticker Tags"
            },
        ],
    },
    {
        id: "materials",
        name: "Materials & Hardware",
        icon: Boxes,
        items: [
            { type: "Filament", brand: "Bambu Lab", model: "PLA" },
            {
                type: "Filament", brand: "Bambu Lab", model: "PETG"
            },
            { type: "Filament", brand: "Bambu Lab", model: "ABS" },
            {
                type: "Filament", brand: "Bambu Lab", model: "TPU"
            },
            { type: "Filament", brand: "Bambu Lab", model: "PLA-CF" },
            {
                type: "Filament", brand: "Bambu Lab", model: "PPA-CF"
            },
            { type: "Vinyl", brand: "Bambu Lab", model: "Matte Heat Transfer" },
            {
                type: "Vinyl", brand: "Bambu Lab", model: "Carbon Fiber Texture Removable"
            },
        ],
    },
];

const fabricationPrinter = {
    name: "Bambu Lab H2C",
    image: "/workshop/H2C.png",
    scale: 1.25,
    description: "Multi-material additive manufacturing and digital cutting platform equipped with the Vortek interchangeable hotend system.",
    tags: [
        "FDM",
        "Vortek",
        "Multi-Material",
        "Engineering Materials",
        "Digital Cutting",
    ],
};

const fabricationAccessories = [
    {
        name: "AMS 2 Pro",
        image: "/workshop/AMS-2-PRO.png",
        description: "Automated multi-material management and drying.",
        scale: 1.8,
    },
    {
        name: "AMS HT",
        image: "/workshop/AMS-HT.png",
        description: "High-temperature drying for hygroscopic materials.",
        scale: 1.625,
    },
    {
        name: "Cutting Module",
        image: "/workshop/CUTTING-MODULE.png",
        description: "Digital blade cutting for compatible sheet materials.",
        scale: 1.0,
    },
];

const socialLinks = [
    {
        name: "LinkedIn",
        username: "Gurtej Singh",
        url: "https://www.linkedin.com/in/gurtejsingh7121/",
        icon: FaLinkedin,
        enabled: true,
    },
    {
        name: "GitHub",
        username: "@YoGurt31",
        url: "https://github.com/YoGurt31",
        icon: FaGithub,
        enabled: true,
    },
    {
        name: "Email",
        username: "gurtejsingh7121@gmail.com",
        url: "mailto:gurtejsingh7121@gmail.com",
        icon: Mail,
        enabled: true,
    },
    {
        name: "YouTube",
        username: "@YoGurt317",
        url: "https://www.youtube.com/@YoGurt317",
        icon: FaYoutube,
        enabled: false,
    },
    {
        name: "X / Twitter",
        username: "@GurtejS317",
        url: "https://x.com/GurtejS317",
        icon: FaXTwitter,
        enabled: false,
    },
    {
        name: "Instagram",
        username: "@gurt3jyyy",
        url: "https://www.instagram.com/gurt3jyyy/",
        icon: FaInstagram,
        enabled: false,
    },
];

const experienceCategories = [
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

const experiences = {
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

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

const sectionClasses = "relative scroll-mt-24 border-t border-white/5 px-6 py-20";

const arrowClasses = "shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent";

function SectionHeading({ title, description }) {
    return (<>
        <div className="mb-[15px] h-[2px] w-[31px] bg-primary"/>

        <h2 className="font-heading text-4xl font-bold tracking-tight md:text-5xl">
            {title}
            <span className="text-accent">.</span>
        </h2>

        {description && (<p className="mt-6 max-w-5xl text-lg leading-relaxed text-secondary">
            {description}
        </p>)}
    </>);
}

function Section({ id, title, description, placeholder = false, children }) {
    return (<section id={id} className={`${sectionClasses}${placeholder ? " min-h-[45vh]" : ""}`}>
        <div className="mx-auto max-w-6xl">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
            >
                <SectionHeading title={title} description={description}/>
            </motion.div>

            {children}
        </div>
    </section>);
}

function Logo({ size = "h-11 w-11", onClick }) {
    return (<a
        href="#home"
        className="flex shrink-0 items-center"
        aria-label="Gurtej Singh — Home"
        onClick={onClick}
    >
        <img
            src="/logo.svg"
            alt="GS Logo"
            className={`${size} object-contain transition-transform duration-300 hover:scale-110`}
        />
    </a>);
}

function ExperienceLogo({ experience, icon: Icon }) {
    const [imageAvailable, setImageAvailable] = useState(true);

    return (
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white p-2 sm:h-20 sm:w-20">
            {imageAvailable && experience.logo ? (
                <img
                    src={experience.logo}
                    alt={`${experience.organization} logo`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageAvailable(false)}
                    style={{
                        transform: `scale(${experience.scale || 1})`,
                    }}
                    className="h-full w-full object-contain"
                />
            ) : (
                <Icon
                    size={32}
                    className="text-primary"
                />
            )}
        </div>
    );
}


function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);
    return (<header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-background/85 backdrop-blur-xl">
        <nav
            aria-label="Main navigation"
            className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5"
        >
            <Logo onClick={closeMenu}/>

            <div className="hidden items-center gap-5 lg:flex xl:gap-7">
                {navigation.map(({ name, href }) => (<a
                    key={href}
                    href={href}
                    className="whitespace-nowrap text-[13px] text-secondary transition-colors duration-300 hover:text-foreground xl:text-sm"
                >
                    {name}
                </a>))}
            </div>

            <button
                type="button"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-foreground transition-colors hover:bg-surface lg:hidden"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
            >
                {menuOpen ? <X size={22}/> : <Menu size={22}/>}
            </button>
        </nav>

        {menuOpen && (<nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="max-h-[calc(100dvh-85px)] overflow-y-auto border-t border-white/10 bg-background px-6 py-4 lg:hidden"
        >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
                {navigation.map(({ name, href }) => (<a
                    key={href}
                    href={href}
                    onClick={closeMenu}
                    className="rounded-lg px-4 py-3 text-sm text-secondary transition-colors hover:bg-surface hover:text-foreground"
                >
                    {name}
                </a>))}
            </div>
        </nav>)}
    </header>);
}

function Hero() {
    const heroRef = useRef(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
        target: heroRef, offset: ["start start", "end start"],
    });
    const nameOpacity = useTransform(scrollYProgress, [0, 0.55, 0.85], [1, 1, 0]);
    const nameY = useTransform(scrollYProgress, [0, 0.85], [0, -130]);
    const nameScale = useTransform(scrollYProgress, [0, 0.85], [1, 0.85]);
    const descriptionOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8], [1, 1, 0]);
    const descriptionY = useTransform(scrollYProgress, [0, 0.8], [0, -65]);
    return (<section
        ref={heroRef}
        id="home"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pt-24 sm:px-6"
    >
        <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
                backgroundImage: "linear-gradient(var(--site-grid) 1px, transparent 1px), linear-gradient(90deg, var(--site-grid) 1px, transparent 1px)",
                backgroundSize: "65px 65px",
                maskImage: "radial-gradient(ellipse at center, black 10%, transparent 75%)",
            }}
        />

        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]"/>

        <div className="relative z-10 mx-auto w-full max-w-7xl text-center">
            <motion.div style={reduceMotion ? undefined : {
                opacity: nameOpacity, y: nameY, scale: nameScale,
            }}>
                <motion.h1
                    initial={reduceMotion ? false : {
                        opacity: 0, y: 70, filter: "blur(12px)",
                    }}
                    animate={{
                        opacity: 1, y: 0, filter: "blur(0px)",
                    }}
                    transition={{
                        duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-hero whitespace-nowrap text-[clamp(1.5rem,8vw,8rem)] font-bold leading-[1.1] tracking-[-0.035em] text-foreground"
                >
                    GURTEJ SINGH
                </motion.h1>
            </motion.div>

            <motion.div
                style={reduceMotion ? undefined : {
                    opacity: descriptionOpacity, y: descriptionY,
                }}
                className="mt-10"
            >
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.65 }}
                >
                    <p className="font-body text-base font-medium text-secondary sm:text-lg md:text-xl">
                        Mechanical Engineering Student @ New York Institute of Technology
                    </p>

                    <p className="mt-5 font-heading text-xl font-bold tracking-[0.08em] text-accent sm:text-2xl md:text-[1.75rem]">
                        Jack Of All Trades
                    </p>
                </motion.div>

                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.9 }}
                    className="mt-12 flex items-center justify-center"
                >
                    <a
                        href="#projects"
                        className="group flex items-center gap-2 rounded-lg bg-primary px-8 py-4 font-medium text-white transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_0_35px_var(--site-glow)]"
                    >
                        Explore My Work

                        <ArrowUpRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </a>
                </motion.div>
            </motion.div>
        </div>

        <motion.a
            href="#about"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-foreground"
            aria-label="Scroll to About"
        >
            <motion.div
                animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
            >
                <ChevronDown size={25}/>
            </motion.div>
        </motion.a>
    </section>);
}

function AboutSection() {
    const [headshotAvailable, setHeadshotAvailable] = useState(true);
    return (<Section id="about" title="About Me">
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
        >
            <h3 className="mt-5 flex flex-wrap gap-x-3 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
                {aboutMe.roles.map((role) => (<span key={role}>
                            {role}
                    <span className="text-accent">.</span>
                        </span>))}
            </h3>

            <div className="mt-10 grid items-center gap-10 md:grid-cols-[0.75fr_1.25fr] lg:gap-16">
                <div className="mx-auto w-full max-w-[340px]">
                    <div className="relative">
                        <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl"/>

                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-primary/40 bg-surface">
                            {headshotAvailable ? (<img
                                src={aboutMe.headshot}
                                alt="Gurtej Singh"
                                loading="lazy"
                                decoding="async"
                                onError={() => setHeadshotAvailable(false)}
                                className="h-full w-full object-cover object-center"
                            />) : (<div className="flex h-full w-full items-center justify-center p-12">
                                <img src="/logo.svg" alt="GS Logo" className="w-full object-contain"/>
                            </div>)}
                        </div>
                    </div>
                </div>

                <div className="min-w-0">
                    <div className="space-y-5">
                        {aboutMe.biography.map((paragraph) => (<p key={paragraph} className="text-base leading-relaxed text-secondary md:text-lg">
                            {paragraph}
                        </p>))}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2">
                        {aboutMe.interests.map((interest) => (<span
                            key={interest}
                            className="rounded-md border border-white/10 bg-surface px-3 py-1.5 text-xs text-secondary sm:text-sm"
                        >
                                    {interest}
                                </span>))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                            href={aboutMe.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-primary-hover hover:shadow-[0_0_25px_var(--site-glow)]"
                        >
                            <FileText size={18}/>

                            View Résumé

                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </a>

                        <a
                            href="#connect"
                            className="group inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-surface px-5 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary hover:bg-surface-hover"
                        >
                            Contact Me

                            <ArrowUpRight size={16} className={arrowClasses}/>
                        </a>
                    </div>
                </div>
            </div>
        </motion.div>

        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-14 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3"
        >
            {aboutMe.education.map(({ label, value, icon: Icon }) => (<div key={label} className="flex items-center gap-4 sm:justify-center">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/20 text-accent">
                    <Icon size={23}/>
                </div>

                <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-secondary">
                        {label}
                    </p>

                    <p className="mt-1.5 font-heading text-base font-semibold text-foreground">
                        {value}
                    </p>
                </div>
            </div>))}
        </motion.div>
    </Section>);
}

function ExperienceCard({ experience, icon: Icon }) {
    return (
        <article className="group min-w-0 rounded-xl border border-white/10 bg-surface p-5 transition-colors duration-300 hover:border-primary sm:p-6">
            <div className="flex items-start gap-4 sm:gap-5">
                <ExperienceLogo
                    experience={experience}
                    icon={Icon}
                />

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                        <h3 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
                            {experience.title}
                        </h3>

                        {experience.date && (
                            <span className="text-xs font-medium text-secondary sm:text-sm">
                                {experience.date}
                            </span>
                        )}
                    </div>

                    <p className="mt-1 text-sm font-medium text-accent sm:text-base">
                        {experience.organization}
                    </p>

                    {experience.location && (
                        <p className="mt-1 text-xs text-secondary sm:text-sm">
                            {experience.location}
                        </p>
                    )}
                </div>
            </div>

            {experience.description && (
                <p className="mt-5 text-sm leading-relaxed text-secondary sm:text-base">
                    {experience.description}
                </p>
            )}

            {experience.skills?.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                    {experience.skills.map((skill) => (
                        <span
                            key={skill}
                            className="rounded-md border border-white/10 bg-background px-3 py-1.5 text-xs text-secondary sm:text-sm"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            )}

            {experience.coursework?.length > 0 && (
                <div className="mt-6 border-t border-white/10 pt-5">
                    <h4 className="font-heading text-base font-semibold text-foreground">
                        Relevant Coursework
                    </h4>

                    <div className="mt-5 space-y-5">
                        {experience.coursework.map((group) => (
                            <div key={group.title}>
                                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-secondary">
                                    {group.title}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {group.courses.map((course) => (
                                        <span
                                            key={course}
                                            className="rounded-md border border-white/10 bg-background px-3 py-1.5 text-xs text-secondary sm:text-sm"
                                        >
                                            {course}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </article>
    );
}

function ExperienceSection() {
    const [activeCategory, setActiveCategory] = useState("professional");

    const selectedCategory = experienceCategories.find(
        (category) => category.id === activeCategory
    );

    const selectedExperiences = experiences[activeCategory];

    return (
        <Section
            id="experience"
            title="Experience"
            description="My professional journey, technical leadership, and academic development."
        >
            <motion.div
                initial={{opacity: 0, y: 25}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.1}}
                transition={{duration: 0.6, delay: 0.1}}
                className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-xl sm:p-6 md:p-8"
            >
                <div className="overflow-hidden rounded-xl border border-white/10 bg-background">
                    <CategoryTabs
                        categories={experienceCategories}
                        activeCategory={activeCategory}
                        onChange={setActiveCategory}
                        label="Experience categories"
                    />

                    <div className="p-4 sm:p-6 md:p-8">
                        <div
                            key={activeCategory}
                            className="relative ml-2 space-y-6 border-l border-primary/40 pl-5 sm:ml-3 sm:pl-8"
                        >
                            {selectedExperiences.map((experience, index) => (
                                <motion.div
                                    key={`${experience.organization}-${experience.title}`}
                                    initial={{opacity: 0, y: 15}}
                                    animate={{opacity: 1, y: 0}}
                                    transition={{
                                        duration: 0.35,
                                        delay: index * 0.08,
                                    }}
                                    className="relative"
                                >
                                    <div className="absolute -left-[27px] top-8 h-3 w-3 rounded-full border-2 border-primary bg-background sm:-left-[39px]"/>

                                    <ExperienceCard
                                        experience={experience}
                                        icon={selectedCategory.icon}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </Section>
    );
}

function SkillsSection() {
    return (<Section
        id="skills"
        title="Technical Skills"
        description="The tools, technologies, and disciplines behind my work."
    >
        <div className="mt-12 grid gap-5 md:grid-cols-2">
            {skillCategories.map(({ name, icon: Icon, skills }, index) => (<motion.div
                key={name}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                    duration: 0.5, delay: (index % 2) * 0.1,
                }}
                className="group min-w-0 rounded-2xl border border-white/10 bg-surface p-5 transition-colors duration-300 hover:border-primary sm:p-6"
            >
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/20 text-accent transition-colors duration-300 group-hover:bg-primary/30 group-hover:text-accent-light">
                        <Icon size={23}/>
                    </div>

                    <h3 className="font-heading text-lg font-semibold text-foreground sm:text-xl">
                        {name}
                    </h3>
                </div>

                <div className="my-5 h-px bg-white/10"/>

                <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (<span
                        key={skill}
                        className="rounded-md border border-white/10 bg-background px-3 py-1.5 text-xs text-secondary transition-colors duration-200 hover:border-primary/50 hover:text-foreground sm:text-sm"
                    >
                                    {skill}
                                </span>))}
                </div>
            </motion.div>))}
        </div>
    </Section>);
}

function ProjectsSection() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const carouselRef = useRef(null);
    const reduceMotion = useReducedMotion();

    const filteredProjects = projects.filter(
        (project) =>
            activeCategory === "all" ||
            project.categories.includes(activeCategory)
    );

    const showUpcoming =
        activeCategory === "all" &&
        projects.length < 3;

    function updateScrollButtons() {
        const carousel = carouselRef.current;

        if (!carousel) return;

        setCanScrollLeft(carousel.scrollLeft > 2);

        setCanScrollRight(
            carousel.scrollLeft + carousel.clientWidth <
            carousel.scrollWidth - 2
        );
    }

    function scrollProjects(direction) {
        const carousel = carouselRef.current;

        if (!carousel) return;

        const cards = Array.from(carousel.children);

        if (!cards.length) return;

        const offsets = cards.map(
            (card) => card.offsetLeft - cards[0].offsetLeft
        );

        const currentPosition = carousel.scrollLeft;

        const target = direction > 0
            ? offsets.find((offset) => offset > currentPosition + 2)
            : [...offsets].reverse().find(
                (offset) => offset < currentPosition - 2
            );

        carousel.scrollTo({
            left: target ?? (
                direction > 0
                    ? carousel.scrollWidth - carousel.clientWidth
                    : 0
            ),
            behavior: reduceMotion ? "instant" : "smooth",
        });
    }

    useEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        carousel.scrollLeft = 0;

        updateScrollButtons();

        const observer = new ResizeObserver(updateScrollButtons);

        observer.observe(carousel);

        Array.from(carousel.children).forEach(
            (child) => observer.observe(child)
        );

        carousel.addEventListener(
            "scroll",
            updateScrollButtons,
            {passive: true}
        );

        return () => {
            observer.disconnect();

            carousel.removeEventListener(
                "scroll",
                updateScrollButtons
            );
        };
    }, [activeCategory]);

    return (
        <Section
            id="projects"
            title="Projects"
            description="From concept to creation — a collection of my engineering, design, and development projects."
        >
            <motion.div
                initial={{opacity: 0, y: 25}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.1}}
                transition={{duration: 0.6, delay: 0.1}}
                className="mt-12"
            >
                <div className="flex flex-wrap gap-2">
                    {projectCategories.map((category) => {
                        const Icon = category.icon;
                        const active = category.id === activeCategory;

                        return (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setActiveCategory(category.id)}
                                aria-pressed={active}
                                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                    active
                                        ? "border-primary/50 bg-primary/10 text-foreground"
                                        : "border-white/10 bg-surface text-secondary hover:border-primary/40 hover:text-foreground"
                                }`}
                            >
                                <Icon
                                    size={17}
                                    className={active ? "text-accent" : ""}
                                />

                                {category.name}
                            </button>
                        );
                    })}
                </div>

                <div className="mb-5 mt-8 flex items-center justify-between gap-4">
                    <p className="text-sm text-secondary">
                        {filteredProjects.length}{" "}
                        {filteredProjects.length === 1
                            ? "Project"
                            : "Projects"}
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => scrollProjects(-1)}
                            disabled={!canScrollLeft}
                            aria-label="Previous project"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-surface text-foreground transition-all hover:border-primary hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-foreground"
                        >
                            <ChevronLeft size={21}/>
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollProjects(1)}
                            disabled={!canScrollRight}
                            aria-label="Next project"
                            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-surface text-foreground transition-all hover:border-primary hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-foreground"
                        >
                            <ChevronRight size={21}/>
                        </button>
                    </div>
                </div>

                <div
                    ref={carouselRef}
                    className="relative flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {filteredProjects.map((project) => (
                        <div
                            key={project.id}
                            className="w-full shrink-0 snap-start snap-always sm:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]"
                        >
                            <ProjectCard project={project}/>
                        </div>
                    ))}

                    {showUpcoming && (
                        <div className="w-full shrink-0 snap-start snap-always sm:w-[calc((100%-1.25rem)/2)] xl:w-[calc((100%-2.5rem)/3)]">
                            <UpcomingProjectCard/>
                        </div>
                    )}
                </div>

                {filteredProjects.length === 0 && !showUpcoming && (
                    <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-surface/50 px-6 py-12 text-center">
                        <FolderPlus
                            size={40}
                            strokeWidth={1.25}
                            className="text-secondary"
                        />

                        <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                            No Projects Yet
                        </h3>

                        <p className="mt-2 text-sm text-secondary">
                            Projects in this category are coming soon.
                        </p>

                        <button
                            type="button"
                            onClick={() => setActiveCategory("all")}
                            className="mt-5 cursor-pointer text-sm font-medium text-accent transition-colors hover:text-foreground"
                        >
                            View All Projects
                        </button>
                    </div>
                )}
            </motion.div>
        </Section>
    );
}

function CategoryTabs({ categories, activeCategory, onChange, distributed = false, label = "Equipment categories", }) {
    const layout = distributed ? "grid grid-cols-2 gap-2 md:grid-cols-4" : "flex flex-wrap items-center gap-2 sm:gap-3";
    const buttonLayout = distributed ? "min-w-0 justify-center gap-2 px-2 text-center" : "shrink-0 gap-3 px-4";
    return (<div
        role="group"
        aria-label={label}
        className={`${layout} border-b border-white/10 bg-white/[0.04] p-3 sm:p-4`}
    >
        {categories.map(({ id, name, icon: Icon }) => {
            const active = id === activeCategory;
            return (<button
                key={id}
                type="button"
                onClick={() => onChange(id)}
                aria-pressed={active}
                className={`flex cursor-pointer items-center rounded-lg border py-3 text-sm font-medium transition-all duration-200 ${buttonLayout} ${active ? "border-white/10 bg-surface text-foreground shadow-sm" : "border-transparent text-secondary hover:bg-white/5 hover:text-foreground"}`}
            >
                <Icon size={17} className={`shrink-0 ${active ? "text-accent" : ""}`}/>

                <span>{name}</span>
            </button>);
        })}
    </div>);
}

function EquipmentTable({ items }) {
    return (<div className="min-w-0 divide-y divide-white/10 px-4 py-2 sm:px-6 sm:py-3">
        {items.map(({ type, brand, model }) => (<div
            key={`${type}-${brand}-${model}`}
            className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[minmax(110px,0.8fr)_minmax(90px,0.7fr)_minmax(0,1.7fr)] sm:items-center sm:gap-4"
        >
                    <span className="text-sm font-medium text-foreground">
                        {type}
                    </span>

            <span className="text-sm text-secondary">
                        {brand}
                    </span>

            <span className="text-sm font-medium text-foreground sm:text-right">
                        {model}
                    </span>
        </div>))}
    </div>);
}

function EquipmentPanel({ categories, distributed = false, renderFeature, }) {
    const [activeCategory, setActiveCategory] = useState(categories[0].id);
    const selectedCategory = categories.find(({ id }) => id === activeCategory) ?? categories[0];
    return (<motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-xl sm:p-6 md:p-8"
    >
        <div className="overflow-hidden rounded-xl border border-white/10 bg-background">
            <CategoryTabs
                categories={categories}
                activeCategory={selectedCategory.id}
                onChange={setActiveCategory}
                distributed={distributed}
            />

            {renderFeature?.(selectedCategory.id)}

            <EquipmentTable items={selectedCategory.items}/>
        </div>
    </motion.div>);
}

function EquipmentImage({ name, image, scale = 1, className = "", hover = false, }) {
    return (<img
        src={image}
        alt={name}
        loading="lazy"
        decoding="async"
        style={{ transform: `scale(${scale})` }}
        className={`object-contain ${className}${hover ? " transition-transform duration-300 group-hover:scale-105" : ""}`}
    />);
}

function FabricationShowcase() {
    return (<div className="border-b border-white/10 p-6 md:p-8">
        <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
            <div className="flex items-center justify-center">
                <EquipmentImage {...fabricationPrinter} className="max-h-72 w-full"/>
            </div>

            <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                    Digital Fabrication
                </p>

                <h3 className="font-heading text-3xl font-bold text-foreground">
                    {fabricationPrinter.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-secondary">
                    {fabricationPrinter.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {fabricationPrinter.tags.map((tag) => (<span
                        key={tag}
                        className="rounded-md border border-white/10 bg-surface px-3 py-1.5 text-xs text-secondary"
                    >
                                {tag}
                            </span>))}
                </div>
            </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {fabricationAccessories.map((accessory) => (<div
                key={accessory.name}
                className="group rounded-xl border border-white/10 bg-surface p-4 transition-colors hover:border-primary"
            >
                <div className="flex h-36 items-center justify-center overflow-hidden">
                    <EquipmentImage {...accessory} className="h-full w-full" hover/>
                </div>

                <h4 className="mt-4 font-heading font-semibold text-foreground">
                    {accessory.name}
                </h4>

                <p className="mt-2 text-xs leading-relaxed text-secondary">
                    {accessory.description}
                </p>
            </div>))}
        </div>
    </div>);
}

function CertificationCard({ name, issuer, type, file }) {
    const Icon = type === "Course Certificate" ? FileCheck : Award;
    const certificateUrl = `${import.meta.env.BASE_URL}certifications/${encodeURIComponent(file ?? `${name}.pdf`)}`;
    return (<a
        href={certificateUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${name} certificate (opens in a new tab)`}
        className="group flex h-full min-w-0 flex-col rounded-xl border border-white/10 bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-surface-hover"
    >
        <div className="flex items-center justify-between gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/20 text-accent transition-colors duration-300 group-hover:bg-primary/30 group-hover:text-accent-light">
                <Icon size={22}/>
            </div>

            <ArrowUpRight size={18} className={arrowClasses}/>
        </div>

        <h3 className="mt-5 font-heading text-base font-semibold leading-snug text-foreground">
            {name}
        </h3>

        <p className="mt-2 text-sm text-secondary">
            {issuer}
        </p>

        <div className="mt-auto pt-5">
            <div className="border-t border-white/10 pt-4">
                    <span className="text-xs text-secondary">
                        {type}
                    </span>
            </div>
        </div>
    </a>);
}

function CertificationsSection() {
    const [activeCategory, setActiveCategory] = useState("general");
    const visibleCertifications = certifications.filter(({ category }) => activeCategory === "general" || category === activeCategory);
    return (<Section
        id="certifications"
        title="Certifications"
        description="Certifications and credentials earned throughout my engineering journey."
    >
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-xl sm:p-6 md:p-8"
        >
            <div className="overflow-hidden rounded-xl border border-white/10 bg-background">
                <CategoryTabs
                    categories={certificationCategories}
                    activeCategory={activeCategory}
                    onChange={setActiveCategory}
                    label="Certification categories"
                    distributed
                />

                {visibleCertifications.length > 0 ? (<div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
                    {visibleCertifications.map((certificate) => (<CertificationCard key={`${certificate.issuer}-${certificate.name}`} {...certificate}/>))}
                </div>) : (<div className="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
                    <Award size={32} className="text-muted"/>

                    <p className="text-sm text-secondary">
                        No credentials in this category yet.
                    </p>
                </div>)}
            </div>
        </motion.div>
    </Section>);
}

function SetupSection() {
    return (<Section id="setup" title="My Setup" description="The hardware powering my software.">
        <EquipmentPanel categories={setupCategories}/>
    </Section>);
}

function WorkshopSection() {
    return (<Section
        id="workshop"
        title="My Workshop"
        description="The tools and equipment I use to design, prototype, fabricate, and build."
    >
        <EquipmentPanel
            categories={workshopCategories}
            distributed
            renderFeature={(category) => category === "fabrication" ? <FabricationShowcase /> : null}
        />
    </Section>);
}

function ConnectSection() {
    return (<Section
        id="connect"
        title="Connect With Me"
        description="Whether you're interested in collaborating, discussing, or just connecting, feel free to reach out."
    >
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {socialLinks
                .filter(({ enabled }) => enabled)
                .map(({ name, username, url, icon: Icon }, index) => {
                    const isEmail = url.startsWith("mailto:");
                    return (<motion.a
                        key={name}
                        href={url}
                        target={isEmail ? undefined : "_blank"}
                        rel={isEmail ? undefined : "noopener noreferrer"}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.45, delay: index * 0.06,
                        }}
                        whileHover={{ y: -3 }}
                        className="group flex min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-surface px-5 py-5 transition-all duration-300 hover:border-primary hover:bg-surface-hover"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/20 text-accent transition-colors duration-300 group-hover:bg-primary/30 group-hover:text-accent-light">
                            <Icon size={23}/>
                        </div>

                        <div className="min-w-0 flex-1">
                            <h3 className="font-heading text-base font-semibold text-foreground">
                                {name}
                            </h3>

                            <p className="mt-1 break-words text-sm text-secondary">
                                {username}
                            </p>
                        </div>

                        <ArrowUpRight size={18} className={arrowClasses}/>
                    </motion.a>);
                })}
        </div>
    </Section>);
}

function Footer() {
    return (<footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
            <Logo size="h-12 w-12"/>

            <p className="text-right text-sm text-muted">
                © {new Date().getFullYear()} Gurtej Singh
            </p>
        </div>
    </footer>);
}


export default function App() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-background font-body text-foreground">
            <Header/>

            <main>
                <Hero/>

                <AboutSection/>

                <ExperienceSection/>

                <SkillsSection/>

                <ProjectsSection/>

                <CertificationsSection/>

                <SetupSection/>

                <WorkshopSection/>

                <ConnectSection/>
            </main>

            <Footer/>
        </div>
    );
}