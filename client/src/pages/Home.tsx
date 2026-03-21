import { useState } from "react";

type Tab = "projects" | "about";

const projects = [
  {
    id: 1,
    title: "Project One",
    year: "2024",
    description: "A short description of what this project is about and what was built.",
    tags: ["Design", "Development"],
  },
  {
    id: 2,
    title: "Project Two",
    year: "2023",
    description: "A short description of what this project is about and what was built.",
    tags: ["Research", "Strategy"],
  },
  {
    id: 3,
    title: "Project Three",
    year: "2023",
    description: "A short description of what this project is about and what was built.",
    tags: ["Development"],
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");

  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-8 pt-10 pb-6 flex items-end justify-between">
        <span className="text-sm tracking-widest uppercase text-foreground/50 select-none">
          Portfolio
        </span>
        <nav className="flex gap-8">
          <button
            data-testid="tab-projects"
            onClick={() => setActiveTab("projects")}
            className={`text-xs tracking-widest uppercase transition-opacity ${
              activeTab === "projects"
                ? "text-foreground opacity-100"
                : "text-foreground opacity-35 hover:opacity-60"
            }`}
          >
            Projects
          </button>
          <button
            data-testid="tab-about"
            onClick={() => setActiveTab("about")}
            className={`text-xs tracking-widest uppercase transition-opacity ${
              activeTab === "about"
                ? "text-foreground opacity-100"
                : "text-foreground opacity-35 hover:opacity-60"
            }`}
          >
            About me
          </button>
        </nav>
      </header>

      <main className="flex-1 px-8 py-12 max-w-2xl">
        {activeTab === "projects" && (
          <div data-testid="section-projects">
            <ul className="divide-y divide-border">
              {projects.map((project) => (
                <li
                  key={project.id}
                  data-testid={`project-item-${project.id}`}
                  className="py-8 group cursor-pointer"
                >
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h2 className="text-base font-medium text-foreground group-hover:opacity-60 transition-opacity uppercase tracking-wider">
                      {project.title}
                    </h2>
                    <span className="text-sm text-foreground/40 shrink-0">{project.year}</span>
                  </div>
                  <p className="text-sm text-foreground/50 leading-relaxed mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-foreground/40 tracking-wide uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "about" && (
          <div data-testid="section-about" className="space-y-8">
            <div>
              <h1 className="text-base font-medium text-foreground mb-4 uppercase tracking-wider">
                Naam Achternaam
              </h1>
              <p className="text-sm text-foreground/60 leading-relaxed">
                Een korte beschrijving van wie je bent en wat je doet. Je kunt
                hier vertellen over je achtergrond, interesses en werkwijze.
              </p>
            </div>

            <div>
              <p className="text-sm text-foreground/60 leading-relaxed">
                Momenteel werk je aan projecten die te maken hebben met design,
                technologie of andere vakgebieden. Je werkt graag samen met
                gelijkgestemde mensen.
              </p>
            </div>

            <div className="pt-2">
              <ul className="space-y-2">
                <li>
                  <a
                    href="mailto:mail@example.com"
                    data-testid="link-email"
                    className="text-sm text-foreground/50 hover:text-foreground transition-colors"
                  >
                    mail@example.com
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    data-testid="link-linkedin"
                    className="text-sm text-foreground/50 hover:text-foreground transition-colors"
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
