import { useState } from "react";
import { useRoute, Link } from "wouter";
import { ChevronDown } from "lucide-react";
import { getProjectBySlug } from "@/lib/projects";

export default function Project() {
  const [, params] = useRoute("/projects/:slug");
  const [openCalc, setOpenCalc] = useState(false);

  const project = params ? getProjectBySlug(params.slug) : undefined;

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col">
        <header className="px-8 pt-10 pb-6 flex items-end justify-between">
          <Link
            href="/"
            data-testid="link-portfolio"
            className="text-xs tracking-widest uppercase text-foreground transition-colors duration-200 hover:text-[#7B2535]"
          >
            Portfolio · Lucas Le
          </Link>
        </header>
        <main className="flex-1 px-8 py-20">
          <p className="text-sm text-foreground uppercase tracking-widest">
            Project niet gevonden
          </p>
        </main>
      </div>
    );
  }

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
            data-testid="link-back-projects"
            className="text-xs tracking-widest uppercase text-foreground transition-all duration-200 ease-out hover:text-[#7B2535] hover:scale-110 origin-center"
          >
            Projects
          </Link>
          <Link
            href="/about"
            data-testid="link-about"
            className="text-xs tracking-widest uppercase text-foreground transition-all duration-200 ease-out hover:text-[#7B2535] hover:scale-110 origin-center"
          >
            About me
          </Link>
        </nav>
      </header>

      <main className="flex-1 pt-20 pb-20" data-testid={`project-detail-${project.id}`}>
        <section className="px-8">
          <div className="flex items-baseline gap-4 mb-6">
            <h1 className="text-3xl md:text-5xl font-medium uppercase tracking-widest text-foreground">
              {project.title}
            </h1>
            <span className="text-xs text-foreground shrink-0 tracking-widest">
              {project.year}
            </span>
          </div>

          <div className="mb-10 max-w-3xl">
            <div className="text-sm text-foreground leading-relaxed mb-4 space-y-4">
              {Array.isArray(project.description)
                ? project.description.map((para, i) => <p key={i}>{para}</p>)
                : <p>{project.description}</p>}
            </div>
            <div className="flex flex-wrap gap-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-foreground tracking-widest uppercase transition-colors duration-200 hover:text-[#7B2535] border border-foreground px-3 py-1.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </section>

        <img
          data-testid={`image-project-${project.id}`}
          src={project.image}
          alt={project.title}
          className="block w-full object-cover mb-12"
        />

        <section className="px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
            {project.columns.map((col, i) => (
              <div
                key={i}
                data-testid={`column-project-${project.id}-${i}`}
                className="border border-foreground p-6"
              >
                <h3 className="text-xs font-medium uppercase tracking-widest text-foreground mb-4 transition-colors duration-200 hover:text-[#7B2535]">
                  {col.title}
                </h3>
                <p className="text-sm text-foreground leading-relaxed">
                  {col.text}
                </p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl">
            <button
              data-testid={`dropdown-calc-${project.id}`}
              onClick={() => setOpenCalc(!openCalc)}
              className="flex items-center gap-3 text-base md:text-2xl tracking-widest uppercase text-foreground transition-colors duration-200 hover:text-[#7B2535] group"
            >
              <span>BACKGROUND INFORMATION</span>
              <ChevronDown
                className={`w-4 h-4 md:w-6 md:h-6 transition-transform duration-300 ${
                  openCalc ? "rotate-180" : ""
                }`}
              />
            </button>

            {openCalc && (
              <div
                data-testid={`calc-content-${project.id}`}
                className="mt-8 border-t border-border pt-8"
              >
                <div className="text-sm text-foreground leading-relaxed mb-10 max-w-3xl space-y-4">
                  {Array.isArray(project.calculation.text)
                    ? project.calculation.text.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))
                    : <p>{project.calculation.text}</p>}
                </div>
                {project.slug === "project-one" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {project.calculation.images.map((src, i) => (
                      <img
                        key={i}
                        data-testid={`calc-image-${project.id}-${i}`}
                        src={src}
                        alt={`${project.title} — afbeelding ${i + 1}`}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    ))}
                  </div>
                ) : project.slug === "NEKOCRAB" ? (
                  <div className="flex flex-col gap-6">
                    {project.calculation.images[0] && (
                      <img
                        data-testid={`calc-image-${project.id}-0`}
                        src={project.calculation.images[0]}
                        alt={`${project.title} — afbeelding 1`}
                        className="w-full max-w-4xl object-cover"
                      />
                    )}
                    {project.calculation.images[1] && (
                      <img
                        data-testid={`calc-image-${project.id}-1`}
                        src={project.calculation.images[1]}
                        alt={`${project.title} — afbeelding 2`}
                        className="w-[40vw] object-contain"
                      />
                    )}
                    {project.calculation.images.length > 2 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {project.calculation.images.slice(2).map((src, i) => (
                          <img
                            key={i + 2}
                            data-testid={`calc-image-${project.id}-${i + 2}`}
                            src={src}
                            alt={`${project.title} — afbeelding ${i + 3}`}
                            className="w-full aspect-[4/3] object-cover"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col gap-6">
                    {project.calculation.images.map((src, i) => (
                      <img
                        key={i}
                        data-testid={`calc-image-${project.id}-${i}`}
                        src={src}
                        alt={`${project.title} — afbeelding ${i + 1}`}
                        className="w-full max-w-4xl object-cover"
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
