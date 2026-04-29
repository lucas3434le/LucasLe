import projectOneImage from "@assets/Untitled_Project_1777491479947.jpg";
import nekocrabImage from "@assets/Untitled_Project_Camera_SOLIDWORKS_Viewport_1776861105781.jpg";
import nekocrabBackgroundImage from "@assets/Untitled_Project_(2)_Camera_SOLIDWORKS_Viewport_1776863904046.jpg";
import nekocrabQrCode from "@assets/image_1776880102094.png";

export type ProjectColumn = { title: string; text: string };

export type Project = {
  id: number;
  slug: string;
  title: string;
  year: string;
  tags: string[];
  description: string | string[];
  image: string;
  columns: ProjectColumn[];
  calculation: {
    text: string | string[];
    images: string[];
  };
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "project-one",
    title: "Project One",
    year: "2024",
    tags: ["Design", "Development", "Precision"],
    description: [
      "The SCARAPAINTER is a penplotter which uses a different movement system than you would usually find in drawing-robots. The parallel scara system makes the machine more compact and material efficient. Two stepper motors control the x-y axis, while a servo pushes a pen down over the z-axis. ",
    ],
    image: projectOneImage,
    columns: [
      {
        title: "DESIGN",
        text: "Korte beschrijving van het idee, de inspiratie en het uitgangspunt van het project.",
      },
      {
        title: "SOFTWARE",
        text: "Korte beschrijving van het ontwerp- en bouwproces, de iteraties en gemaakte keuzes.",
      },
      {
        title: "DISCUSSION",
        text: "Korte beschrijving van het eindresultaat, geleerde lessen en mogelijke vervolgstappen.",
      },
    ],
    calculation: {
      text: [
        "This project covers the design and building process of a five bar linkage. By using inverse kinematics, it is possible to reach any point in a designated x-y field by giving the stepper motors a specific combination of angles.",
        "To make this machine work, the arms must be as stiff as possible while the joints remain lightweight and smooth. I understand that there is no way to achieve exactly the right tolerances and fittings just by looking at a Solidworks model, so I tested over and over again until I found the perfect smooth fittings. This took a long time, but the hardest part of the project was definitely the electronic connection. Even with the simpelest components and wiring I did not manage to get the microstepping right. The drivers i bought should be capable of 1/32 microstepping, while I was only able to achieve the standard full step. This caused the robot arm to stutter alot and made the machine not precise at all. However, the most important objective for me was to implement the concept of inverse kinematics, which is furter explained below.",
      ],
      images: [
        "https://picsum.photos/seed/proj1a/900/500",
        "https://picsum.photos/seed/proj1b/900/500",
      ],
    },
  },
  {
    id: 2,
    slug: "NEKOCRAB",
    title: "NEKOCRAB",
    year: "2026",
    tags: ["Mobility design", "Servo control"],
    description:
      "The NEKOCRAB is a completely self-designed four-legged robot that is capable of exactly five actions. These actions are: walking forward, rotating clockwise and anti-clockwise, waving and shaking its ass.",
    image: nekocrabImage,
    columns: [
      {
        title: "DESIGN",
        text: "The robot is completely designed in SolidWorks. I used a caliper and open-source 3D-models of electronic components to get accurate measurements for the real body. After the computer aided design I 3D-printed all the functional bodyparts. All the electronics fit perfectly in every pressfitted PLA part.",
      },
      {
        title: "SOFTWARE",
        text: "For the software I simply used the arduino IDE environment. The C++ code consists of five functions to connect the hard-coded servo's to a bluetooth device like my phone. The app I used is ROBOREBO (unpaid) becaus I don't want to spend money unnessesairy things. ",
      },
      {
        title: "Discussion",
        text: "This project also has a lot of mistakes. Not exactly mistakes but more like missed opportunities for improvement. For instance, I didn't start with a specific goal in mind when designing the robot, so it basically has no useful purpose. Also, if you look inside the robot I used a ESP32 shield for simplicity, while I also could've designed a custom PCB to save some space for better cable management. Still the project is a great start to understand real-life motion, with the help hard-coding and using trial and error methods instead of calculating theoretical kinematics.",
      },
    ],
    calculation: {
      text: "Here I added a QR code to see the working project. There are also more images of the robot.",
      images: [nekocrabBackgroundImage, nekocrabQrCode],
    },
  },
  {
    id: 3,
    slug: "project-three",
    title: "Project Three",
    year: "2022",
    tags: ["Development"],
    description:
      "A short description of what this project is about, the challenge it addressed, and the approach taken to solve it. This is a few sentences long to give context.",
    image: "https://picsum.photos/seed/proj3main/1600/700",
    columns: [
      {
        title: "DESIGN",
        text: "Korte beschrijving van het idee, de inspiratie en het uitgangspunt van het project.",
      },
      {
        title: "SOFTWARE",
        text: "Korte beschrijving van het ontwerp- en bouwproces, de iteraties en gemaakte keuzes.",
      },
      {
        title: "DISCUSSION",
        text: "Korte beschrijving van het eindresultaat, geleerde lessen en mogelijke vervolgstappen.",
      },
    ],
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

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
