import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";

export function Hero() {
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