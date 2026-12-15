import { Header } from "./components/layout/Header.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { Hero } from "./sections/Hero.jsx";
import { AboutSection } from "./sections/AboutSection.jsx";
import { ExperienceSection } from "./sections/ExperienceSection.jsx";
import { SkillsSection } from "./sections/SkillsSection.jsx";
import { ProjectsSection } from "./sections/ProjectsSection.jsx";
import { CertificationsSection } from "./sections/CertificationsSection.jsx";
import { SetupSection } from "./sections/SetupSection.jsx";
import { WorkshopSection } from "./sections/WorkshopSection.jsx";
import { ConnectSection } from "./sections/ConnectSection.jsx";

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
