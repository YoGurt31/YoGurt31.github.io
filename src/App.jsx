import {useRef, useState} from "react";
import {motion, useReducedMotion, useScroll, useTransform} from "motion/react";
import {
    ArrowUpRight, Boxes, ChevronDown, Cpu, Headphones, Mail, Menu, Monitor, Mouse, Printer, Wrench, X,
} from "lucide-react";
import {FaGithub, FaInstagram, FaLinkedin, FaYoutube} from "react-icons/fa";
import {FaXTwitter} from "react-icons/fa6";

const navigation = [{name: "About", href: "#about"}, {name: "Experience", href: "#experience"}, {
    name: "Skills", href: "#skills"
}, {name: "Projects", href: "#projects"}, {name: "Certifications", href: "#certifications"}, {
    name: "My Setup", href: "#setup"
}, {name: "My Workshop", href: "#workshop"}, {name: "Connect", href: "#connect"},];

const socialLinks = [{
    name: "LinkedIn",
    username: "Gurtej Singh",
    url: "https://www.linkedin.com/in/gurtejsingh7121/",
    icon: FaLinkedin,
    enabled: true,
}, {
    name: "GitHub", username: "@YoGurt31", url: "https://github.com/YoGurt31", icon: FaGithub, enabled: true,
}, {
    name: "Email",
    username: "gurtejsingh7121@gmail.com",
    url: "mailto:gurtejsingh7121@gmail.com",
    icon: Mail,
    enabled: true,
}, {
    name: "YouTube", username: "@YoGurt317", url: "https://www.youtube.com/@YoGurt317", icon: FaYoutube, enabled: false,
}, {
    name: "X / Twitter", username: "@GurtejS317", url: "https://x.com/GurtejS317", icon: FaXTwitter, enabled: false,
}, {
    name: "Instagram",
    username: "@gurt3jyyy",
    url: "https://www.instagram.com/gurt3jyyy/",
    icon: FaInstagram,
    enabled: false,
},];

const setupCategories = [{
    id: "computer",
    name: "Computer",
    icon: Monitor,
    items: [{type: "Motherboard", brand: "ASUS", model: "ROG Maximus Z790 Dark Hero"}, {
        type: "Processor", brand: "Intel", model: "Core i9-14900K"
    }, {type: "Graphics Card", brand: "GIGABYTE", model: "GeForce RTX 4060 Ti Eagle OC 8G"}, {
        type: "Memory", brand: "CORSAIR", model: "VENGEANCE RGB DDR5 32GB (2×16GB)"
    }, {type: "Storage", brand: "Samsung", model: "990 EVO 1TB NVMe SSD"}, {
        type: "Power Supply", brand: "ASUS", model: "ROG Thor 850W Platinum II"
    }, {type: "CPU Cooler", brand: "NZXT", model: "Kraken 280mm AIO"}, {
        type: "Case", brand: "NZXT", model: "H5 Elite Compact ATX"
    }, {type: "Operating System", brand: "Microsoft", model: "Windows 11"}, {
        type: "Internet", brand: "Verizon", model: "Fios 1 Gig (1000 Mbps Up/Down)"
    },],
}, {
    id: "peripherals", name: "Peripherals", icon: Mouse, items: [{
        type: "Monitor", brand: "ASUS", model: 'TUF Gaming VG32VQ1B — 32" 1440p HDR Curved'
    }, {type: "Primary Mouse", brand: "Logitech", model: "G305"}, {
        type: "Secondary Mouse", brand: "Logitech", model: "MX Master 4"
    }, {type: "Keyboard", brand: "Logitech", model: "G413 SE Full-Size"}, {
        type: "Webcam", brand: "Logitech", model: "Brio 4K"
    }, {type: "USB-C Hub", brand: "Anker", model: "10-in-1 Desktop USB-C Hub"},],
}, {
    id: "audio", name: "Audio", icon: Headphones, items: [{type: "Headphones", brand: "Sony", model: "WH-1000XM5"},],
},];

const workshopCategories = [{
    id: "fabrication",
    name: "Digital Fabrication",
    icon: Printer,
    items: [{type: "3D Printer", brand: "Bambu Lab", model: "H2C"}, {
        type: "Hotend System", brand: "Bambu Lab", model: "Vortek"
    }, {type: "Filament Management", brand: "Bambu Lab", model: "AMS 2 Pro"}, {
        type: "High-Temperature Drying", brand: "Bambu Lab", model: "AMS HT"
    }, {type: "Digital Cutting", brand: "Bambu Lab", model: "Cutting Module"},],
}, {
    id: "tools",
    name: "Tools & Assembly",
    icon: Wrench,
    items: [{type: "Digital Caliper", brand: "Jiavarry", model: "6-inch / 150 mm"}, {
        type: "Heat Gun", brand: "SEEKONE", model: "350W Mini Heat Gun"
    }, {type: "Needle Files", brand: "Generic", model: "6-Piece Carbon Steel Mini Set"}, {
        type: "Wire Stripper", brand: "Mr. Pen", model: "Wire Stripper"
    }],
}, {
    id: "electronics", name: "Electronics & Mechatronics", icon: Cpu, items: [{
        type: "NFC Tags", brand: "Generic", model: "NFC Sticker Tags"
    },],
}, {
    id: "materials",
    name: "Materials & Hardware",
    icon: Boxes,
    items: [{type: "Filament", brand: "Bambu Lab", model: "PLA"}, {
        type: "Filament", brand: "Bambu Lab", model: "PETG"
    }, {type: "Filament", brand: "Bambu Lab", model: "ABS"}, {
        type: "Filament", brand: "Bambu Lab", model: "TPU"
    }, {type: "Filament", brand: "Bambu Lab", model: "PLA-CF"}, {
        type: "Filament", brand: "Bambu Lab", model: "PPA-CF"
    }, {type: "Vinyl", brand: "Bambu Lab", model: "Matte Heat Transfer"}, {
        type: "Vinyl", brand: "Bambu Lab", model: "Carbon Fiber Texture Removable"
    },],
},];

const fabricationPrinter = {
    name: "Bambu Lab H2C",
    image: "/workshop/H2C.png",
    scale: 1.25,
    description: "Multi-material additive manufacturing and digital cutting platform equipped with the Vortek interchangeable hotend system.",
    tags: ["FDM", "Vortek", "Multi-Material", "Engineering Materials", "Digital Cutting",],
};

const fabricationAccessories = [{
    name: "AMS 2 Pro",
    image: "/workshop/AMS-2-PRO.png",
    description: "Automated multi-material management and drying.",
    scale: 1.8,
}, {
    name: "AMS HT",
    image: "/workshop/AMS-HT.png",
    description: "High-temperature drying for hygroscopic materials.",
    scale: 1.625,
}, {
    name: "Cutting Module",
    image: "/workshop/CUTTING-MODULE.png",
    description: "Digital blade cutting for compatible sheet materials.",
    scale: 1.0,
},];

const placeholderSections = [{
    id: "about",
    title: "About Me",
    description: "Passionate engineering and computer science student with a love for technology and innovation. Detail-oriented problem solver and natural leader with strong communication skills. Experienced in leading teams, fostering collaboration, and applying knowledge to real-world situations.",
}, {
    id: "experience",
    title: "Experience",
    description: "My professional experience, technical leadership, robotics mentoring, and STEM education.",
}, {
    id: "skills", title: "Technical Skills", description: "The trades I be jacking.",
}, {
    id: "projects",
    title: "Projects",
    description: "A collection of projects, each with its own detailed page documenting the development process.",
}, {
    id: "certifications",
    title: "Certifications",
    description: "Professional certifications and technical credentials earned throughout my engineering journey.",
},];

const fadeUp = {
    hidden: {opacity: 0, y: 30}, visible: {opacity: 1, y: 0},
};

const sectionClasses = "relative scroll-mt-24 border-t border-white/5 px-6 py-20";

const arrowClasses = "shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent";

function SectionHeading({title, description}) {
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

function Section({id, title, description, placeholder = false, children}) {
    return (<section
        id={id}
        className={`${sectionClasses}${placeholder ? " min-h-[45vh]" : ""}`}
    >
        <div className="mx-auto max-w-6xl">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{once: true, amount: 0.2}}
                variants={fadeUp}
                transition={{duration: 0.6}}
            >
                <SectionHeading
                    title={title}
                    description={description}
                />
            </motion.div>

            {children}
        </div>
    </section>);
}

function Logo({size = "h-11 w-11", onClick}) {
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
                {navigation.map(({name, href}) => (<a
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
                {navigation.map(({name, href}) => (<a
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

    const {scrollYProgress} = useScroll({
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

        <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]"/>

        <div className="relative z-10 mx-auto w-full max-w-7xl text-center">
            <motion.div
                style={reduceMotion ? undefined : {
                    opacity: nameOpacity, y: nameY, scale: nameScale,
                }}
            >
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
                    initial={reduceMotion ? false : {opacity: 0, y: 25}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.8, delay: 0.65}}
                >
                    <p className="font-body text-base font-medium text-secondary sm:text-lg md:text-xl">
                        Mechanical Engineering Student @ New York Institute of Technology
                    </p>

                    <p className="mt-5 font-heading text-xl font-bold tracking-[0.08em] text-accent sm:text-2xl md:text-[1.75rem]">
                        Jack Of All Trades
                    </p>
                </motion.div>

                <motion.div
                    initial={reduceMotion ? false : {opacity: 0, y: 25}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.8, delay: 0.9}}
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
            initial={reduceMotion ? false : {opacity: 0}}
            animate={{opacity: 1}}
            transition={{delay: 1.5}}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-foreground"
            aria-label="Scroll to About"
        >
            <motion.div
                animate={reduceMotion ? undefined : {y: [0, 8, 0]}}
                transition={{repeat: Infinity, duration: 2}}
            >
                <ChevronDown size={25}/>
            </motion.div>
        </motion.a>
    </section>);
}

function CategoryTabs({
                          categories, activeCategory, onChange, distributed = false,
                      }) {
    const layout = distributed ? "grid grid-cols-2 gap-2 md:grid-cols-4" : "flex flex-wrap items-center gap-2 sm:gap-3";

    const buttonLayout = distributed ? "min-w-0 justify-center gap-2 px-2 text-center" : "shrink-0 gap-3 px-4";

    return (<div
        role="group"
        aria-label="Equipment categories"
        className={`${layout} border-b border-white/10 bg-white/[0.04] p-3 sm:p-4`}
    >
        {categories.map(({id, name, icon: Icon}) => {
            const active = id === activeCategory;

            return (<button
                key={id}
                type="button"
                onClick={() => onChange(id)}
                aria-pressed={active}
                className={`flex cursor-pointer items-center rounded-lg border py-3 text-sm font-medium transition-all duration-200 ${buttonLayout} ${active ? "border-white/10 bg-surface text-foreground shadow-sm" : "border-transparent text-secondary hover:bg-white/5 hover:text-foreground"}`}
            >
                <Icon
                    size={17}
                    className={`shrink-0 ${active ? "text-accent" : ""}`}
                />

                <span>{name}</span>
            </button>);
        })}
    </div>);
}

function EquipmentTable({items}) {
    return (<div className="min-w-0 divide-y divide-white/10 px-4 py-2 sm:px-6 sm:py-3">
        {items.map(({type, brand, model}) => (<div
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

function EquipmentPanel({
                            categories, distributed = false, renderFeature,
                        }) {
    const [activeCategory, setActiveCategory] = useState(categories[0].id);

    const selectedCategory = categories.find(({id}) => id === activeCategory) ?? categories[0];

    return (<motion.div
        initial={{opacity: 0, y: 25}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.1}}
        transition={{duration: 0.6, delay: 0.1}}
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

function EquipmentImage({
                            name, image, scale = 1, className = "", hover = false,
                        }) {
    return (<img
        src={image}
        alt={name}
        loading="lazy"
        decoding="async"
        style={{transform: `scale(${scale})`}}
        className={`object-contain ${className}${hover ? " transition-transform duration-300 group-hover:scale-105" : ""}`}
    />);
}

function FabricationShowcase() {
    return (<div className="border-b border-white/10 p-6 md:p-8">
        <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr]">
            <div className="flex items-center justify-center">
                <EquipmentImage
                    {...fabricationPrinter}
                    className="max-h-72 w-full"
                />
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
                    <EquipmentImage
                        {...accessory}
                        className="h-full w-full"
                        hover
                    />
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

function SetupSection() {
    return (<Section
        id="setup"
        title="My Setup"
        description="The hardware and tools behind my work."
    >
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
            renderFeature={(category) => category === "fabrication" ? <FabricationShowcase/> : null}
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
                .filter(({enabled}) => enabled)
                .map(({name, username, url, icon: Icon}, index) => {
                    const isEmail = url.startsWith("mailto:");

                    return (<motion.a
                        key={name}
                        href={url}
                        target={isEmail ? undefined : "_blank"}
                        rel={isEmail ? undefined : "noopener noreferrer"}
                        initial={{opacity: 0, y: 20}}
                        whileInView={{opacity: 1, y: 0}}
                        viewport={{once: true}}
                        transition={{
                            duration: 0.45, delay: index * 0.06,
                        }}
                        whileHover={{y: -3}}
                        className="group flex min-w-0 items-center gap-4 rounded-xl border border-white/10 bg-surface px-5 py-5 transition-all duration-300 hover:border-primary hover:bg-surface-hover"
                    >
                        <div
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/20 text-accent transition-colors duration-300 group-hover:bg-primary/30 group-hover:text-accent-light">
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

                        <ArrowUpRight
                            size={18}
                            className={arrowClasses}
                        />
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
    return (<div className="min-h-screen overflow-x-hidden bg-background font-body text-foreground">
        <Header/>

        <main>
            <Hero/>

            {placeholderSections.map((section) => (<Section
                key={section.id}
                {...section}
                placeholder
            />))}

            <SetupSection/>

            <WorkshopSection/>

            <ConnectSection/>
        </main>

        <Footer/>
    </div>);
}