// Edit this file to change the site. Save, then refresh index.html.
// To hide a collection, project, image, skill group or job, add hidden: true,
// inside its { ... } block. The order here is the order on the page.

window.portfolio = {
  profile: {
    name: "Sanskar Jaiswal",
    status: "Available for work", // Leave empty to hide the green dot and message.
    intro: "I’m a computer science student building games in Unreal Engine and designing YouTube thumbnails.",
    email: "technologiccompany.sanskar+mywebsite@gmail.com",
    contact: "Have a game idea or a video that needs a thumbnail? I’d love to hear about it.",
    soundButton: true,
    socials: {
      GitHub: "https://github.com/ROYALKINGSJ",
      LinkedIn: "https://linkedin.com/in/tech-com-35705a235",
      ArtStation: "https://royalkingsj.artstation.com",
      Sketchfab: "https://sketchfab.com/ROYALKINGSJ",
      Gumroad: "https://royalkingsj.gumroad.com/",
      Patreon: "https://patreon.com/TECHCOM",
    },
  },

  // Each id matches a file in portfolio/. All media paths start at the site root.
  collections: [
    {
      id: "unreal",
      title: "Unreal Game Development",
      icon: "game",
      cover: "assets/art/portal.webp",
      summary: "Personal prototypes, gameplay mechanics and experiments in Unreal Engine.",
      intro: "I’m learning Unreal Engine by building small prototypes. Right now I’m working on how players move between a menu and a game, and where C++ and Blueprints fit together.",
      projectHeading: "Current projects",
      projects: [
        {
          title: "Toy prototype",
          tag: "In progress",
          tools: ["Unreal Engine", "C++", "UMG"],
          image: "assets/art/portal.webp",
          alt: "A glowing portal set in a forest ruin",
          caption: "Concept illustration",
          description: "My first step is a working main menu. I’m learning how to connect a button on screen to the player controller so clicking Play hands control to the player.",
          details: [
            "The menu widget displays the buttons. I’m using it to learn how a click in the interface can call a C++ function.",
            "The player controller handles input. The next step is to switch from a visible mouse cursor in the menu to character controls in the game.",
          ],
          // Optional: link: "https://...", linkLabel: "Watch demo",
        },
      ],
      topics: [
        { title: "Gameplay mechanics", text: "I’m exploring how player input drives movement and how small changes to timing affect the feel of a game." },
        { title: "Blueprints and C++", text: "I’m learning which parts of a mechanic to write in C++ and which values to expose in Blueprints for quick tests." },
        { title: "3D environments", text: "I’m experimenting with light, scale and the placement of objects to guide a player through a scene." },
      ],
    },
    {
      id: "thumbnails",
      title: "Thumbnail Design",
      icon: "image",
      cover: "", // Automatically use the first visible gallery image.
      summary: "YouTube thumbnails, gaming visuals and graphic design studies.",
      intro: "I’m learning how to make an image read at a glance. I use Affinity to experiment with colour, contrast and composition for YouTube.",
      galleryHeading: "Design gallery",
      // Add a line for each file. Filters are created from the category names.
      gallery: [
        { title: "The Stadium", category: "Gaming", image: "media/thumbnails/stadium.webp", alt: "Phantom Liberty stadium concept art with cranes and glowing signs" },
        { title: "West Gate", category: "Gaming", image: "media/thumbnails/west-gate.webp", alt: "Phantom Liberty industrial gateway in the afternoon light" },
        { title: "Rose", category: "Abstract", image: "media/thumbnails/rose.webp", alt: "Overlapping pink and lavender curves" },
        { title: "Sunshine", category: "Abstract", image: "media/thumbnails/sunshine.webp", alt: "Golden curves crossing a pale yellow background" },
      ],
      credits: "Gaming references from Cyberpunk 2077: Phantom Liberty. Concept art by CD PROJEKT RED.",
    },
  ],

  skills: [
    { title: "Game development", icon: "game", items: ["Unreal Engine", "Blueprints", "C++", "C#"] },
    { title: "Programming", icon: "code", items: ["C", "Java (OOP)", "Python", "SQL", "Git", "GitHub"] },
    { title: "Design & 3D", icon: "image", items: ["Affinity", "Vector editing", "Pixel editing", "3D modelling", "Rendering"] },
    { title: "Data & visualisation", icon: "chart", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn"] },
  ],

  experience: [
    {
      title: "Web Developer",
      type: "Freelance · AI-assisted development",
      dates: "2022 – Present",
      description: "I build websites, including this portfolio, with help from tools like Gemini and Google AI Studio. I use them to try out layouts and work through the code behind each interaction.",
    },
    {
      title: "Unreal Engine Game Developer",
      type: "Personal projects",
      dates: "2021 – Present",
      description: "I build small gameplay prototypes to learn how 3D environments, player controls and visual scripting work together in Unreal Engine.",
    },
  ],
};
