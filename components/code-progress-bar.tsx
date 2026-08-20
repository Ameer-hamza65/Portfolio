"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react"; // You'll need to install lucide-react if not already

export default function CodeProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [currentSection, setCurrentSection] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Define the sections to track
  const sections = [
    { id: "intro", name: "intro" },
    { id: "about", name: "about me" },
    { id: "skills", name: "skills" },
    { id: "projects", name: "projects" },
    { id: "experience", name: "experience" },
    { id: "achievements", name: "achievements" },
    { id: "certifications", name: "certifications" },
    { id: "contact", name: "contact" },
  ];

  // Track which sections are currently visible (up to current position)
  const [visibleSections, setVisibleSections] = useState<string[]>([]);

  useEffect(() => {
    // Initial check for sections
    const checkSections = () => {
      // Find all section elements in the document
      const allSections = document.querySelectorAll("section[id], div[id]");

      // Map our predefined sections to actual DOM elements
      const sectionElements = Array.from(allSections)
        .filter((element) =>
          sections.some((section) => section.id === element.id),
        )
        .map((element) => ({
          id: element.id,
          element: element,
          top: element.getBoundingClientRect().top + window.scrollY,
        }));

      return sectionElements;
    };

    const handleScroll = () => {
      // Calculate scroll progress
      const totalHeight = document.body.scrollHeight - window.innerHeight;
      const progress = Math.min(window.scrollY / totalHeight, 1);
      setScrollProgress(progress);

      // Set visibility of progress bar based on scroll position
      const shouldBeVisible = window.scrollY > 100;
      setIsVisible(shouldBeVisible);

      // Hide/show the header when progress bar is visible/hidden
      const header = document.querySelector("header");
      if (header) {
        if (shouldBeVisible) {
          header.classList.add("opacity-0", "pointer-events-none");
          header.classList.remove("opacity-100");
        } else {
          header.classList.add("opacity-100");
          header.classList.remove("opacity-0", "pointer-events-none");
        }
      }

      // Get all valid section elements with their positions
      const sectionElements = checkSections();
      if (sectionElements.length === 0) return;

      // Sort sections by their position on the page
      sectionElements.sort((a, b) => a.top - b.top);

      // Find which section is currently in view
      let currentlyInView = "";
      const scrollPosition = window.scrollY + window.innerHeight * 0.3;

      // Find the last section that's above the current scroll position
      for (let i = sectionElements.length - 1; i >= 0; i--) {
        if (sectionElements[i].top <= scrollPosition) {
          currentlyInView = sectionElements[i].id;
          break;
        }
      }

      if (currentlyInView && currentSection !== currentlyInView) {
        setCurrentSection(currentlyInView);

        // Find the index of the current section in the sorted sections array
        const currentIndex = sectionElements.findIndex(
          (section) => section.id === currentlyInView,
        );

        // Get all sections up to and including the current one
        const newVisibleSections = sectionElements
          .slice(0, currentIndex + 1)
          .map((section) => section.id);

        setVisibleSections(newVisibleSections);
      }

      // If we're at the bottom of the page, show all sections
      if (progress > 0.95) {
        const allSectionIds = sectionElements.map((section) => section.id);
        setVisibleSections(allSectionIds);
        setCurrentSection(allSectionIds[allSectionIds.length - 1]);
      }
    };

    // Run once on mount to initialize
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentSection]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest("[data-dropdown]")) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMenuOpen]);

  const progressPercent = Math.round(scrollProgress * 100);

  // Generate the code content based on visible sections
  const generateCodeContent = () => {
    if (visibleSections.length === 0)
      return <span className="animate-pulse">_</span>;

    return (
      <>
        {visibleSections.map((sectionId, index) => {
          const section = sections.find((s) => s.id === sectionId);
          const isCurrentSection = currentSection === sectionId;
          const isLastSection = index === visibleSections.length - 1;

          return (
            <span key={index} className="opacity-90">
              {"{"}
              {section && (
                <button
                  onClick={() => scrollToSection(sectionId)}
                  className="hover:text-white hover:underline transition-all cursor-pointer"
                  aria-label={`Scroll to ${section.name}`}
                >
                  {section.name}
                </button>
              )}
              {/* Add closing brace if: 
                  1. This is not the current section, OR
                  2. This is the last section AND we've reached 100% progress */}
              {(!isCurrentSection ||
                (isLastSection && progressPercent >= 100)) &&
                "}"}
              {/* Add cursor only to the current section and when not at 100% */}
              {isLastSection && isCurrentSection && progressPercent < 100 && (
                <span className="animate-pulse">_</span>
              )}
            </span>
          );
        })}
      </>
    );
  };

  // Function to scroll to a section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -20 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 left-0 right-0 z-[60] px-2 sm:px-4 py-2.5 bg-gray-950/80 backdrop-blur-xl border-b border-white/10 shadow-glass"
    >
      <div className="max-w-6xl mx-auto relative">
        <div className="flex items-center gap-2 sm:gap-4 font-mono text-xs sm:text-sm">
          {/* Terminal indicator - hidden on mobile */}
          <div className="hidden sm:flex items-center flex-shrink-0">
            <span className="text-teal-400 mr-1.5 font-bold">➜</span>
            <span className="text-blue-400 font-bold">{progressPercent}%</span>
          </div>

          {/* Progress bar - takes remaining space */}
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Reading progress"
            className="flex-1 bg-white/[0.04] backdrop-blur-md rounded-xl h-6 overflow-hidden relative border border-white/10 shadow-inner"
          >
            <div
              className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-teal-400 transition-all duration-150 ease-out shadow-glow-sm"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="absolute top-0 left-0 w-full h-full flex items-center px-2 text-xs">
                <code className="text-white font-bold whitespace-nowrap overflow-hidden drop-shadow-sm">
                  {generateCodeContent()}
                </code>
              </div>
            </div>

            {/* Remaining percentage - responsive text */}
            <div className="absolute top-0 right-2 h-full flex items-center">
              <code className="text-gray-300 text-xs font-semibold">
                <span className="hidden md:block">
                  {progressPercent < 100
                    ? `${100 - progressPercent}% remaining`
                    : "complete"}
                </span>
                <span className="md:hidden">
                  {progressPercent < 100 ? `${100 - progressPercent}%` : "✓"}
                </span>
              </code>
            </div>
          </div>

          {/* Navigation Dropdown */}
          <div className="relative flex-shrink-0" data-dropdown>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center justify-center bg-white/[0.04] hover:bg-white/10 border border-white/10 text-white rounded-xl p-1.5 transition-all touch-manipulation hover:scale-105"
              aria-label="Jump to section"
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
            >
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={`sm:w-4 sm:h-4 transition-transform duration-200 ${
                  isMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isMenuOpen && (
              <div
                role="menu"
                aria-label="Page sections"
                className="absolute right-0 mt-2 w-40 sm:w-48 glass-panel border border-white/10 rounded-2xl shadow-2xl z-50 max-h-80 overflow-y-auto p-1.5"
              >
                <div className="space-y-0.5">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      role="menuitem"
                      aria-label={`Jump to ${section.name} section`}
                      onClick={() => scrollToSection(section.id)}
                      className={`block w-full text-left px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all touch-manipulation ${
                        currentSection === section.id
                          ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-glow-sm"
                          : "text-gray-300 hover:bg-white/10 hover:text-white active:bg-white/15"
                      }`}
                    >
                      <span>{section.name}</span>
                      {currentSection === section.id && (
                        <span className="float-right text-xs opacity-90" aria-hidden="true">
                          •
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
