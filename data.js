// ─────────────────────────────────────────────────────────────
//  YOUR CONTENT LIVES HERE.
//  Edit this file to update the site — no HTML changes needed.
//  To add a project: copy one object in `projects` and change it.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Mariana Arnez",
  role: "Software Developer",
  tagline: "I build web apps and automate the slow parts of work: from 3 days to under 2 hours.",
  location: "Santa Cruz, Bolivia",
  email: "mariana.arnez99@gmail.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/mariana-arnez" },
  ],
  cvFile: "", // e.g. "assets/cv.pdf" — leave empty to hide the download button
  about: [
    "I'm a systems engineer from Santa Cruz, Bolivia. Since 2023 I've worked at Jalasoft, building web applications and automating processes with n8n, Python and Node.js.",
    "I'm especially interested in artificial intelligence and data science. I'd like to use alternative data to help more microentrepreneurs in Bolivia get access to credit.",
    "I speak Spanish, German and English, and spent a school year in Zurich studying entirely in German.",
  ],
};

export const experience = [
  {
    when: "Mar 2023 — now",
    title: "Development Engineer",
    place: "Jalasoft, Santa Cruz (remote)",
    text: "Automated processes with n8n, cutting turnaround from 3 days to under 2 hours. Built survey applications used by more than 2,000 people, redesigned their main modules to make them easier to use, and added data analysis reports that are ready in minutes. I work in Scrum teams in English.",
  },
  {
    when: "2018 — 2023",
    title: "Systems Engineering degree",
    place: "Universidad Privada de Santa Cruz (UPSA), Bolivia",
    text: "Graduated with an average of 88/100 and an honourable mention for my degree project. Excellence scholarship in both semesters of 2018.",
  },
  {
    when: "2017",
    title: "School exchange year",
    place: "Kantonsschule Zürich Nord, Zurich, Switzerland",
    text: "A full academic year taught in German.",
  },
];

export const skills = [
  "Python", "JavaScript", "React", "Node.js", "n8n", "MongoDB",
  "Git", "Docker", "Kubernetes", "Scrum",
  "Spanish (native)", "German (C1)", "English (TOEFL iBT 91)",
];

// color: one of "fruit" | "opal" | "blood" | "thorn"
// image: path to a screenshot in /assets (optional — a colour block shows if empty)
// repo / live: links (optional — buttons only show when filled in)
export const projects = [
  {
    title: "ALICIA",
    year: "2020",
    tags: ["AI", "WhatsApp chatbot", "Hackathon winner"],
    text: "An AI assistant against COVID-19 that checks symptoms daily, gives an approximate prognosis and shares official measures. One of 3 winners among 126 ideas at the Hackathon Virtual Covid-19. I helped build the chatbot in a team of 5 students.",
    color: "blood",
    image: "",
    repo: "",
    live: "",
  },
  {
    title: "Survey applications",
    year: "2023 — now",
    tags: ["React", "Node.js", "MongoDB"],
    text: "Survey apps built at Jalasoft and used by more than 2,000 people, with redesigned main modules and data analysis reports that are ready in minutes.",
    color: "opal",
    image: "",
    repo: "",
    live: "",
  },
  {
    title: "Independent authors' bookshop",
    year: "2023",
    tags: ["Web app", "Degree project"],
    text: "A web app for buying and reading books by the Sociedad de Autores Independientes. My degree project at UPSA, awarded an honourable mention.",
    color: "thorn",
    image: "",
    repo: "",
    live: "",
  },
];
