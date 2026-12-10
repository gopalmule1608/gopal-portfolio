const icon = (name) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-original.svg`;

// `invert: true` is for logos that are dark by default so they stay visible.
export const skillGroups = [
  {
    label: "Frontend",
    hint: "HTML · CSS · JS",
    skills: [
      { name: "HTML", logo: icon("html5") },
      { name: "CSS", logo: icon("css3") },
      { name: "JavaScript", logo: icon("javascript") },
      { name: "React.js", logo: icon("react") },
      { name: "Tailwind CSS", logo: icon("tailwindcss") },
    ],
  },
  {
    label: "Backend",
    hint: "Server",
    skills: [
      { name: "Node.js", logo: icon("nodejs") },
      { name: "Express.js", logo: icon("express"), invert: true },
    ],
  },
  {
    label: "Database",
    hint: "Data",
    skills: [
      { name: "MongoDB", logo: icon("mongodb") },
      { name: "Redis", logo: icon("redis") },
    ],
  },
  {
    label: "DevOps & Tools",
    hint: "Ship it",
    skills: [
      { name: "Docker", logo: icon("docker") },
      { name: "Git", logo: icon("git") },
      { name: "GitHub", logo: icon("github"), invert: true },
    ],
  },
];

export const marqueeWords = [
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "JavaScript",
  "Tailwind CSS",
  "Redis",
  "Docker",
  "Git",
  "GitHub",
];

// Text for the rotating badge around the portrait.
export const badgeText = "REACT • NODE.JS • MONGODB • JAVASCRIPT •";
