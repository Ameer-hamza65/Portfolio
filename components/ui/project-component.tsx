import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { EyeIcon, Sparkle } from "lucide-react";
import { useCursorContext } from "@/context/cursor-context";
interface ProjectComponentProps {
  title: string;
  projectHeading: string;
  description: string;
  imageUrl: string;
  features: string[];
  techstack: { [key: string]: string };
  projectUrl?: string;
  theme: string;
  gradient_from?: string;
  gradient_to?: string;
  gradient_via?: string;
  githubUrl?: string;
}

const PortfolioComponent: React.FC<ProjectComponentProps> = ({
  title,
  projectHeading,
  description,
  imageUrl,
  features,
  techstack,
  projectUrl,
  theme,
  gradient_from,
  gradient_to,
  gradient_via,
  githubUrl,
}) => {
  const { setGlobalCursorVisible } = useCursorContext();
  const [isHovering, setIsHovering] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    setGlobalCursorVisible(false);
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setGlobalCursorVisible(true);
    setIsHovering(false);
    // Hide the custom cursor when leaving the card
    if (cursorRef.current) {
      cursorRef.current.style.opacity = "0";
    }
  };

  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.style.opacity = "0";
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current && isHovering) {
        requestAnimationFrame(() => {
          if (cursorRef.current) {
            cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
            cursorRef.current.style.opacity = "1";
          }
        });
      }
    };

    if (isHovering) {
      document.addEventListener("mousemove", handleMouseMove);
    } else {
      // Ensure cursor is hidden when not hovering
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "0";
      }
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isHovering]);

  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    if (!imageUrl.endsWith(".mp4")) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    const currentCardRef = cardRef.current;
    if (currentCardRef) {
      observer.observe(currentCardRef);
    }

    return () => {
      if (currentCardRef) {
        observer.unobserve(currentCardRef);
      }
    };
  }, [imageUrl]);

  return (
    <div className="bg-black text-white px-4 sm:px-6 md:px-8 pb-12 sm:pb-16 md:pb-24 flex items-center justify-center relative overflow-hidden min-h-screen">
      <style jsx global>{`
        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .cursor-rotate {
          animation: rotate 8s linear infinite;
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
      `}</style>

      {/* Custom Cursor */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="fixed pointer-events-none z-[9999] transform -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-200"
        style={{
          left: "0px",
          top: "0px",
          opacity: "0",
        }}
      >
        <div className="relative w-[100px] h-[100px]">
          {/* Outer Circle Background */}
          <div className="w-full h-full rounded-full border border-gray-400/80 bg-black/40 flex items-center justify-center relative shadow-[0_0_20px_5px_rgba(255,255,255,0.2)] ring-1 ring-white/10">
            {/* Eye Icon */}
            <div className="flex items-center justify-center bg-white/20 rounded-full w-[50px] h-[50px]">
              <EyeIcon className="w-6 h-6 text-white" strokeWidth={2} />
            </div>

            {/* Curved Rotating Text */}
            <div className="absolute inset-0 animate-spin-slow p-2">
              <svg className="w-full h-full" viewBox="0 0 141 141">
                <defs>
                  <path
                    id="circle-path-js"
                    d="M 70.5,70.5 m -60,0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0"
                  />
                </defs>
                <text
                  className="fill-white font-semibold"
                  style={{
                    fontSize: "16px",
                    letterSpacing: "2px",
                  }}
                >
                  <textPath href="#circle-path-js" startOffset="0%">
                    VIEW DETAILS • VIEW DETAILS • VIEW•
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl w-full flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
        {/* Left Side - Project Showcase */}
        <div className="flex-1 lg:order-1 w-full">
          {/* Dynamic Gradient Border Frame */}
          <div
            className="p-[1.5px] rounded-2xl lg:rounded-3xl transition-all duration-500 shadow-2xl hover:shadow-[0_0_35px_rgba(59,130,246,0.2)]"
            style={{
              background: `linear-gradient(135deg, ${gradient_from || "#3b82f6"}, ${gradient_via || gradient_from || "#8b5cf6"}, ${gradient_to || "#14b8a6"})`,
            }}
          >
            <div
              className="relative rounded-[calc(1rem-1.5px)] lg:rounded-[calc(1.5rem-1.5px)] p-4 sm:p-6 md:p-8 overflow-hidden transition-all duration-500 bg-gray-950/90 backdrop-blur-2xl"
            >
              {/* Background gradient glow inside card */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none blur-2xl"
                style={{
                  background: `radial-gradient(circle at 50% 30%, ${gradient_from || "#3b82f6"}, ${gradient_via || "transparent"}, ${gradient_to || "#14b8a6"})`,
                }}
                aria-hidden="true"
              />

              {/* Header Content */}
              <div className="relative z-10 mb-6 md:mb-8">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-grotesk text-white mb-2 tracking-tight leading-tight break-words">
                  {title}
                </h3>
              </div>

              <div className="relative z-10">
                <div
                  ref={cardRef}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${title} source code on GitHub (opens in new tab)`}
                  className={`bg-gray-900/90 rounded-xl md:rounded-2xl p-3 md:p-4 shadow-2xl border border-white/10 transform transition-all duration-500 hover:scale-[1.02] cursor-none relative overflow-hidden group
    ${isHovering ? "rotate-0 -translate-y-3 shadow-glow-md" : "rotate-1"}`}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => window.open(githubUrl, "_blank")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      window.open(githubUrl, "_blank");
                    }
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  {imageUrl.endsWith(".mp4") ? (
                    shouldLoadVideo ? (
                      <video
                        src={`/projects/${imageUrl}`}
                        autoPlay
                        loop
                        muted
                        playsInline
                        aria-label={`Preview video of ${title}`}
                        className="w-full h-auto object-cover rounded-lg md:rounded-xl shadow-inner"
                      />
                    ) : (
                      <div className="w-full aspect-[960/528] bg-gray-950/80 animate-pulse rounded-lg md:rounded-xl flex items-center justify-center text-xs text-gray-500">
                        Loading preview...
                      </div>
                    )
                  ) : (
                    <Image
                      src={`/projects/${imageUrl}`}
                      alt={`Screenshot preview of ${title}`}
                      width={1200}
                      height={675}
                      className="w-full h-auto object-cover rounded-lg md:rounded-xl shadow-inner"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 800px"
                      unoptimized
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Project Details */}
        <div className="w-full lg:w-2/5 mt-4 lg:mt-0 lg:order-2">
          <div className="glass-card rounded-2xl lg:rounded-3xl p-6 sm:p-8 border-white/10 hover:border-white/20">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-1.5 h-6 rounded-full shadow-glow-sm"
                  style={{ backgroundColor: theme }}
                  aria-hidden="true"
                ></div>
                <h4 className="text-xl sm:text-2xl font-bold font-grotesk tracking-tight text-white break-words">
                  {projectHeading}
                </h4>
              </div>
              <button
                onClick={() =>
                  window.open(projectUrl !== undefined ? projectUrl : githubUrl)
                }
                aria-label={`Check out ${title} live demo or repository (opens in new tab)`}
                className="group text-xs sm:text-sm font-semibold text-white/90 hover:text-white bg-white/[0.06] hover:bg-blue-600/30 border border-white/15 hover:border-blue-400/60 rounded-xl px-3 py-1.5 sm:px-4 sm:py-2 flex items-center gap-2 transition-all duration-300 shadow-sm hover:scale-105 flex-shrink-0"
              >
                Check out
                <div className="relative w-4 h-4" aria-hidden="true">
                  {/* Arrow animations */}
                  <svg
                    className="w-4 h-4 absolute transition-all duration-500 ease-in-out group-hover:translate-x-8 group-hover:-translate-y-6 group-hover:opacity-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 17l9.2-9.2M17 17V7h-10"
                    />
                  </svg>
                  <svg
                    className="w-4 h-4 absolute transition-all duration-500 ease-in-out delay-300 -translate-x-8 translate-y-6 opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 17l9.2-9.2M17 17V7h-10"
                    />
                  </svg>
                </div>
              </button>
            </div>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
              {description}
            </p>

            <div className="space-y-2.5 mb-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <Sparkle
                    className="w-4 h-4 mt-1 flex-shrink-0"
                    aria-hidden="true"
                    style={{
                      fill: theme,
                      color: theme,
                      stroke: "black",
                      strokeWidth: "1px",
                    }}
                  />
                  <span className="text-gray-300 text-sm sm:text-base leading-snug">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-2.5 pt-2 border-t border-white/5" role="list" aria-label="Technologies used">
              {Object.entries(techstack).map(([name, icon], index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-xl px-2.5 sm:px-3 py-1.5 hover:border-blue-400/50 hover:bg-blue-500/10 hover:scale-105 transition-all duration-200"
                >
                  {icon && (
                    <Image
                      src={`/icons/${icon}`}
                      alt={`${name} technology icon`}
                      width={16}
                      height={16}
                      className="w-4 h-4 object-contain"
                    />
                  )}
                  <span className="text-gray-200 text-xs sm:text-sm font-medium">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default PortfolioComponent;
