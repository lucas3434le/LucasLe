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
          Portfolio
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
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  data-testid={`link-project-${project.id}`}
                  className="group relative aspect-[4/5] border border-foreground/30 overflow-hidden text-foreground transition-all duration-300 ease-out hover:border-[#7B2535] hover:text-[#7B2535] hover:-translate-y-1"
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="relative z-10 h-full flex flex-col justify-between p-6">
                    <span
                      className={`text-xs tracking-widest ${
                        project.image ? "text-background" : ""
                      }`}
                    >
                      {project.year}
                    </span>
                    <span
                      className={`text-sm font-medium uppercase tracking-widest ${
                        project.image ? "text-background" : ""
                      }`}
                    >
                      {project.title}
                    </span>
                  </div>
                </Link>
              ))}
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
                Naam Achternaam
              </h1>
              <p className="text-sm text-foreground leading-relaxed">
                Een korte beschrijving van wie je bent en wat je doet. Je kunt
                hier vertellen over je achtergrond, interesses en werkwijze.
              </p>
            </div>

            <div>
              <p className="text-sm text-foreground leading-relaxed">
                Momenteel werk je aan projecten die te maken hebben met design,
                technologie of andere vakgebieden. Je werkt graag samen met
                gelijkgestemde mensen.
              </p>
            </div>

            <div className="pt-2">
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:mail@example.com"
                    data-testid="link-email"
                    className="text-xs tracking-widest uppercase text-foreground transition-colors duration-200 hover:text-[#7B2535]"
                  >
                    mail@example.com
                  </a>
                </li>
                <li>
                  <a
                    href="#"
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
