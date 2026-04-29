import projectOneImage from "@assets/Untitled_Project_1777491479947.jpg";
import nekocrabImage from "@assets/Untitled_Project_Camera_SOLIDWORKS_Viewport_1776861105781.jpg";
import nekocrabBackgroundImage from "@assets/Untitled_Project_(2)_Camera_SOLIDWORKS_Viewport_1776863904046.jpg";
import nekocrabQrCode from "@assets/image_1776880102094.png";
import nekocrabExtra1 from "@assets/IMG-20260417-WA0000_1777496974595.jpeg";
import nekocrabExtra2 from "@assets/Screenshot_20260429_230652_Photos_1777496974596.jpg";
import nekocrabExtra3 from "@assets/20260416_163152_1777496974597.jpg";
import nekocrabExtra4 from "@assets/20260416_163204_1777496974598.jpg";
import scaraQrCode from "@assets/scarapainterQRcode_1777495887873.jpg";
import scaraElectronics1 from "@assets/20260429_224836_1777495887874.jpg";
import scaraElectronics2 from "@assets/20260429_224830_1777495887875.jpg";
import scaraJoint1 from "@assets/Schermafbeelding_2026-04-29_224655_1777495912906.png";
import scaraJoint2 from "@assets/Schermafbeelding_2026-04-29_224629_1777495912906.png";
import scaraPenHolder from "@assets/Schermafbeelding_2026-04-29_224556_1777495912907.png";
import scaraOverview from "@assets/Schermafbeelding_2026-04-29_224537_1777495912908.png";
import scaraKinematics from "@assets/image_1777496413859.png";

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
    title: "SCARAPAINTER",
    year: "2026",
    tags: ["Design", "Development", "Precision"],
    description: [
      "The SCARAPAINTER is a pen plotter that uses a different movement system than you would usually find in drawing robots. The parallel SCARA system makes the machine more compact and material-efficient. Two stepper motors control the x- and y-axes, while a servo pushes the pen down along the z-axis.",
    ],
    image: projectOneImage,
    columns: [
      {
        title: "DESIGN",
        text: "For this project I put a lot of effort into perfecting the mechanical design. The arms must be constrained as strictly as possible to guarantee high precision of the pen. The best option would obviously be to use bearings in the joints, but because I was on a tight budget and figured the machine wouldn't fail at this scale, I fully 3D-printed every joint. Luckily, I was able to use PLA and iterate many times without spending a lot of money until I found the perfect fit for every joint.",
      },
      {
        title: "SOFTWARE",
        text: "At this point I ran into a problem that affected most of the machine's functions: the microsteps were not working properly (see Background Information). However, I still wanted to complete the project. I derived the required inverse kinematic equations and implemented them in Desmos. This gave me an easy visualisation of the machine and the angles needed to reach certain positions in the xy-plane. I then translated these angles into G-code and used LaserGRBL to control the steppers. This way, the machine could move to the designated points.",
      },
      {
        title: "DISCUSSION",
        text: "There is a lot of room for improvement. First of all, using cheap electronics caused issues with precision. An easy fix would be to look at more trusted components from different brands. Also, using a parallel SCARA system for a pen plotter is one of the worst possible choices, because even the slightest angular displacement results in a wobbly line. This movement system would fit much better in a pick-and-place arrangement.",
      },
    ],
    calculation: {
      text: [
        "This project covers the design and building process of a five-bar linkage. By using inverse kinematics, it is possible to reach any point in a designated x-y field by giving the stepper motors a specific combination of angles.",
        "To make this machine work, the arms must be as stiff as possible while the joints remain lightweight and smooth. I knew there was no way to achieve exactly the right tolerances and fittings just by looking at a SolidWorks model, so I tested over and over again until I found the perfect smooth fit. This took a long time, but the hardest part of the project was definitely the electronics. Even with the simplest components and wiring, I could not manage to get the microstepping right. The drivers I bought should have been capable of 1/32 microstepping, while I was only able to achieve the standard full step. This caused the robot arm to stutter a lot and made the machine far from precise. However, the most important objective for me was to implement the concept of inverse kinematics.",
      ],
      images: [
        scaraOverview,
        scaraPenHolder,
        scaraJoint1,
        scaraJoint2,
        scaraElectronics1,
        scaraElectronics2,
        scaraKinematics,
        scaraQrCode,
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
      "The NEKOCRAB is a completely self-designed four-legged robot that is capable of exactly five actions: walking forward, rotating clockwise, rotating counter-clockwise, waving, and shaking its rear end.",
    image: nekocrabImage,
    columns: [
      {
        title: "DESIGN",
        text: "The robot is fully designed in SolidWorks. I used a caliper and open-source 3D models of the electronic components to get accurate measurements for the real body. After the computer-aided design phase, I 3D-printed all the functional body parts. All the electronics fit perfectly into every press-fitted PLA part.",
      },
      {
        title: "SOFTWARE",
        text: "For the software, I simply used the Arduino IDE. The C++ code consists of five functions that connect the hard-coded servos to a Bluetooth device like my phone. The app I used is RoboRemo (free), because I didn't want to spend money on unnecessary things.",
      },
      {
        title: "DISCUSSION",
        text: "This project also has its share of mistakes — or rather, missed opportunities for improvement. For instance, I didn't start with a specific goal in mind when designing the robot, so it basically has no useful purpose. Also, looking inside the robot, I used an ESP32 shield for simplicity, while I could just as well have designed a custom PCB to save space and improve cable management. Still, the project is a great starting point for understanding real-life motion through hard-coding and trial-and-error methods, instead of calculating theoretical kinematics.",
      },
    ],
    calculation: {
      text: "Here I added a QR code to see the working project. There are also more images of the robot.",
      images: [
        nekocrabBackgroundImage,
        nekocrabQrCode,
        nekocrabExtra1,
        nekocrabExtra2,
        nekocrabExtra3,
        nekocrabExtra4,
      ],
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
