import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { projects } from "@/lib/projects";

type Tab = "projects" | "about";

export default function Home() {
  const [location] = useLocation();
  const [activeTab, setActiveTab] = useState<Tab>(
    location === "/about" ? "about" : "projects"
  );

  useEffect(() => {
    setActiveTab(location === "/about" ? "about" : "projects");
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-8 pt-10 pb-6 flex items-end justify-between sticky top-0 bg-background z-10">
        <Link
          href="/"
          data-testid="link-portfolio"
          className="text-xs tracking-widest uppercase text-foreground transition-colors duration-200 hover:text-[#7B2535]"
        >
          Portfolio · Lucas Le
        </Link>
        <nav className="flex gap-8">
          <Link
            href="/"
            data-testid="tab-projects"
            className="text-xs tracking-widest uppercase text-foreground transition-all duration-200 ease-out hover:text-[#7B2535] hover:scale-110 origin-center"
          >
            Projects
          </Link>
          <Link
            href="/about"
            data-testid="tab-about"
            className="text-xs tracking-widest uppercase text-foreground transition-all duration-200 ease-out hover:text-[#7B2535] hover:scale-110 origin-center"
          >
            About me
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {activeTab === "projects" && (
          <div data-testid="section-projects" className="px-8 py-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => {
                const tileContent = (
                  <>
                    {project.comingSoon ? (
                      <>
                        <div className="absolute inset-0 w-full h-full bg-[#1a1a1a]" />
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-[calc(50%-14px)] bg-background/90" />
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-[calc(50%-14px)] bg-background/90" />
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[calc(50%-28px)] bg-background/90" />
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 h-6 w-[calc(50%-28px)] bg-background/90" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center">
                          <div className="w-0 h-0 border-y-[14px] border-y-transparent border-r-[18px] border-r-background/90" />
                          <div className="w-3 h-5 bg-background/90" />
                          <div className="w-0 h-0 border-y-[14px] border-y-transparent border-l-[18px] border-l-background/90" />
                        </div>
                      </>
                    ) : (
                      project.image && (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover"
                          style={
                            project.slug === "project-one"
                              ? { objectPosition: "0% 50%" }
                              : undefined
                          }
                        />
                      )
                    )}
                    <div className="relative z-10 h-full flex flex-col justify-between p-6">
                      <span
                        className={`text-xs tracking-widest ${
                          project.comingSoon ? "text-background" : ""
                        }`}
                      >
                        {project.year}
                      </span>
                      <span
                        className={`text-sm font-medium uppercase tracking-widest ${
                          project.comingSoon || project.image
                            ? "text-background"
                            : ""
                        }`}
                      >
                        {project.title}
                      </span>
                    </div>
                  </>
                );

                if (project.comingSoon) {
                  return (
                    <div
                      key={project.id}
                      data-testid={`tile-project-${project.id}`}
                      className="relative aspect-[4/5] border border-foreground/30 overflow-hidden text-foreground cursor-not-allowed select-none"
                    >
                      {tileContent}
                    </div>
                  );
                }

                return (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    data-testid={`link-project-${project.id}`}
                    className="group relative aspect-[4/5] border border-foreground/30 overflow-hidden text-foreground transition-all duration-300 ease-out hover:border-[#7B2535] hover:text-[#7B2535] hover:-translate-y-1"
                  >
                    {tileContent}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "about" && (
          <div
            data-testid="section-about"
            className="px-8 py-20 max-w-xl space-y-10"
          >
            <div>
              <h1 className="text-sm font-medium uppercase tracking-widest text-foreground mb-5">
                Lucas Le
              </h1>
              <p className="text-sm text-foreground leading-relaxed">
                I am a  19 year old student at the Technical University of Delft, studying Mechanical Engineering. I am currently in my second bachelor year and I am very passionate about robotics and automation. You can find my projects on this website. Also, you can find my LinkedIn profile and email address below.
              </p>
            </div>

            <div className="pt-2">
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:lucas.le18092006@gmail.com"
                    data-testid="link-email"
                    className="text-xs tracking-widest uppercase text-foreground transition-colors duration-200 hover:text-[#7B2535]"
                  >
                    lucas.le18092006@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/lucas-le-095b25268/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-linkedin"
                    className="text-xs tracking-widest uppercase text-foreground transition-colors duration-200 hover:text-[#7B2535]"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
