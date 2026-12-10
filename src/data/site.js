// Single source of truth for personal info. Edit here, not in components.

export const site = {
  name: "Gopal Mule",
  title: "MERN Stack Developer",
  cgpa: "9.0",
  // TODO: add a real email address. Left null on purpose, never invented.
  email: 'gopalmule1608@gmail.com',
  github: "https://github.com/gopalmule1608",
  linkedin: "https://linkedin.com/in/gopal-mule-ba89233b1",
  photo: "/images/gopal-profile.jpg",
};

export const roles = [
  "MERN Stack Developer",
  "Full Stack Developer",
  "Creative Developer",
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

// Sections not in the navbar that should highlight a nav item.
export const navAlias = { certificates: "education" };

export const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "certificates",
  "contact",
];

// Clapperboard cells in the About section.
export const slateCells = [
  { label: "Education", value: "BCA Science\nThird Year" },
  { label: "CGPA", value: "9.0", big: true },
  { label: "Role", value: "MERN Stack Developer" },
  { label: "Interested in", value: "Full Stack Development" },
];

// TODO: replace placeholders with real certificates when available.
export const certificates = [
  { id: 1, title: "Introduction to Generative AI", issuer: "Simplilearn SkillUp (Powered by Google Cloud)", image: "/certification/introduction ai.jpeg" },
  { id: 2, title: "Git & GitHub with AI Bootcamp", issuer: "LETSUPGRADE EDTECH PVT. LTD.", image: "/certification/gitandgithub.jpeg" },
  { id: 3, title: "Introduction to Front End Development", issuer: "Simplilearn SkillUp", image: "/certification/frontend developement.jpeg" },
];
