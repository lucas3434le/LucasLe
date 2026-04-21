import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Tab = "projects" | "about";

const projects = [
  {
    id: 1,
    title: "Project One",
    year: "2024",
    tags: ["Design", "Development", "Precision"],
    description: [
      "This project covers the design and building process of a five bar linkage. By using inverse kinematics, it is possible to reach any point in a designated x-y field by giving the stepper motors a specific combination of angles.",
      "To make this machine work, the arms must be as stiff as possible while the joints remain lightweight and smooth. I understand that there is no way to achieve exactly the right tolerances and fittings just by looking at a Solidworks model, so I tested over and over again until I found the perfect smooth fittings. This took a long time, but the hardest part of the project was definitely the electronic connection. Even with the simpelest components and wiring I did not manage to get the microstepping right. The drivers i bought should be capable of 1/32 microstepping, while I was only able to achieve the standard full step. This caused the robot arm to stutter alot and made the machine not precise at all. However, the most important objective for me was to implement the concept of inverse kinematics, which is furter explained below.",
    ],
    image: "https://picsum.photos/seed/proj1main/1600/700",
    columns: [
      { title: "Concept", text: "Korte beschrijving van het idee, de inspiratie en het uitgangspunt van het project." },
      { title: "Process", text: "Korte beschrijving van het ontwerp- en bouwproces, de iteraties en gemaakte keuzes." },
      { title: "Result", text: "Korte beschrijving van het eindresultaat, geleerde lessen en mogelijke vervolgstappen." },
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    calculation: {
      text: "Here you can add a more detailed explanation of the calculations, methodology, or process behind this project. This section can hold as much text as needed and stretches nearly the full width of the screen for comfortable reading.",
      images: [
        "https://picsum.photos/seed/proj1a/900/500",
        "https://picsum.photos/seed/proj1b/900/500",
      ],
    },
  },
  {
    id: 2,
    title: "Project Two",
    year: "2023",
    tags: ["Research", "Strategy"],
    description:
      "A short description of what this project is about, the challenge it addressed, and the approach taken to solve it. This is a few sentences long to give context.",
    image: "https://picsum.photos/seed/proj2main/1600/700",
    columns: [
      { title: "Concept", text: "Korte beschrijving van het idee, de inspiratie en het uitgangspunt van het project." },
      { title: "Process", text: "Korte beschrijving van het ontwerp- en bouwproces, de iteraties en gemaakte keuzes." },
      { title: "Result", text: "Korte beschrijving van het eindresultaat, geleerde lessen en mogelijke vervolgstappen." },
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    calculation: {
      text: "Here you can add a more detailed explanation of the calculations, methodology, or process behind this project. This section can hold as much text as needed and stretches nearly the full width of the screen for comfortable reading.",
      images: ["https://picsum.photos/seed/proj2a/900/500"],
    },
  },
  {
    id: 3,
    title: "Project Three",
    year: "2022",
    tags: ["Development"],
    description:
      "A short description of what this project is about, the challenge it addressed, and the approach taken to solve it. This is a few sentences long to give context.",
    image: "https://picsum.photos/seed/proj3main/1600/700",
    columns: [
      { title: "Concept", text: "Korte beschrijving van het idee, de inspiratie en het uitgangspunt van het project." },
      { title: "Process", text: "Korte beschrijving van het ontwerp- en bouwproces, de iteraties en gemaakte keuzes." },
      { title: "Result", text: "Korte beschrijving van het eindresultaat, geleerde lessen en mogelijke vervolgstappen." },
    ],
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    calculation: {
      text: "Here you can add a more detailed explanation of the calculations, methodology, or process behind this project. This section can hold as much text as needed and stretches nearly the full width of the screen for comfortable reading.",
      images: [
        "https://picsum.photos/seed/proj3a/900/500",
        "https://picsum.photos/seed/proj3b/900/500",
        "https://picsum.photos/seed/proj3c/900/500",
      ],
    },
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("projects");
  const [openCalc, setOpenCalc] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-8 pt-10 pb-6 flex items-end justify-between sticky top-0 bg-background z-10">
        <span className="text-xs tracking-widest uppercase text-foreground select-none">
          Portfolio
        </span>
        <nav className="flex gap-8">
          <button
            data-testid="tab-projects"
            onClick={() => setActiveTab("projects")}
            className="text-xs tracking-widest uppercase text-foreground transition-all duration-200 ease-out hover:text-[#7B2535] hover:scale-110 origin-center"
          >
            Projects
          </button>
          <button
            data-testid="tab-about"
            onClick={() => setActiveTab("about")}
            className="text-xs tracking-widest uppercase text-foreground transition-all duration-200 ease-out hover:text-[#7B2535] hover:scale-110 origin-center"
          >
            About me
          </button>
        </nav>
      </header>

      <main className="flex-1">
        {activeTab === "projects" && (
          <div data-testid="section-projects">
            {projects.map((project, index) => (
              <section
                key={project.id}
                data-testid={`project-item-${project.id}`}
                className={`px-8 py-20 ${index < projects.length - 1 ? "border-b border-border" : ""}`}
              >
                <div className="flex items-baseline justify-between gap-4 mb-6 max-w-2xl">
                  <h2 className="text-sm font-medium uppercase tracking-widest text-foreground transition-colors duration-200 hover:text-[#7B2535]">
                    {project.title}
                  </h2>
                  <span className="text-xs text-foreground shrink-0 tracking-widest">
                    {project.year}
                  </span>
                </div>

                <div className="mb-10 max-w-3xl">
                  <div className="text-sm text-foreground leading-relaxed mb-4 space-y-4">
                    {Array.isArray(project.description)
                      ? project.description.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))
                      : <p>{project.description}</p>}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-foreground tracking-widest uppercase transition-colors duration-200 hover:text-[#7B2535]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <img
                  data-testid={`image-project-${project.id}`}
                  src={project.image}
                  alt={project.title}
                  className="w-full object-cover mb-12"
                />

                <div className="grid grid-cols-3 gap-10 mb-12">
                  {project.columns.map((col, i) => (
                    <div key={i} data-testid={`column-project-${project.id}-${i}`}>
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
                    onClick={() =>
                      setOpenCalc(openCalc === project.id ? null : project.id)
                    }
                    className="flex items-center gap-3 text-xs tracking-widest uppercase text-foreground transition-colors duration-200 hover:text-[#7B2535] group"
                  >
                    <span>Calculation and More</span>
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-300 ${
                        openCalc === project.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openCalc === project.id && (
                    <div
                      data-testid={`calc-content-${project.id}`}
                      className="mt-8 border-t border-border pt-8"
                    >
                      <p className="text-sm text-foreground leading-relaxed mb-10 max-w-3xl">
                        {project.calculation.text}
                      </p>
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
                    </div>
                  )}
                </div>
              </section>
            ))}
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
