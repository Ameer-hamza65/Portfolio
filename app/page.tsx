"use client";

import { Suspense } from "react";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import SkillsSection from "@/components/skills-section";
import ProjectsSection from "@/components/projects-section";
import ExperienceSection from "@/components/experience-section";
import ContactSection from "@/components/contact-section";
import LoadingScreen from "@/components/loading-screen";
import Header from "@/components/header";
import { AnimatePresence, motion } from "framer-motion";
import CodeProgressBar from "@/components/code-progress-bar";
import IntroAnimation from "@/components/intro-screen";
import { useIntroAnimation } from "@/hooks/use-intro-animation";
import { allProjects, portfolioProfile, certifications } from "@/lib/portfolio-data";
import CertificationsSection from "@/components/certifications-section";

export default function Home() {
  const { showIntro, handleAnimationComplete } = useIntroAnimation();

  return (
    <main className="relative overflow-hidden bg-gray-950/60 text-white min-h-screen">
      {showIntro && (
        <IntroAnimation onAnimationComplete={handleAnimationComplete} />
      )}

      <AnimatePresence mode="wait">
        {!showIntro && (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Suspense fallback={<LoadingScreen />}>
              <Header />
              <CodeProgressBar />
              <HeroSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <CertificationsSection />
              <ExperienceSection />
              <ContactSection />

              <section
                className="sr-only"
                aria-label="Machine readable profile data"
              >
                <h2>{portfolioProfile.name}</h2>
                <p>{portfolioProfile.headline}</p>
                <p>{portfolioProfile.summary}</p>
                <p>Location: {portfolioProfile.location}</p>
                <p>Email: {portfolioProfile.email}</p>
                <p>Phone: {portfolioProfile.phone}</p>
                <p>GitHub: {portfolioProfile.socialLinks.github}</p>
                <p>LinkedIn: {portfolioProfile.socialLinks.linkedin}</p>
                
                <h3>Projects index</h3>
                <ul>
                  {allProjects.map((project) => (
                    <li key={project.projectHeading}>
                      {project.title} | {project.description} | Tech Stack:{" "}
                      {Object.keys(project.techstack).join(", ")} | URL:{" "}
                      {project.projectUrl || project.githubUrl}
                    </li>
                  ))}
                </ul>
                
                <h3>Certifications</h3>
                <ul>
                  {certifications.map((cert, index) => (
                    <li key={index}>
                      {cert.title} - {cert.subtitle}
                    </li>
                  ))}
                </ul>
              </section>
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
