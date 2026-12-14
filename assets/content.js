/*
 * ============================================================
 *  PORTFOLIO CONTENT — edit this file to update the whole site.
 *  Everything below is placeholder text. Replace it with your
 *  own details; the page builds itself from this object.
 * ============================================================
 */
window.PORTFOLIO = {
  name: "Faysal Ali",
  role: "Backend & Full-Stack Developer",
  tagline:
    "I build fast, reliable web applications and APIs, from database design to polished interfaces.",
  location: "Your city, Country",
  available: true, // shows the "Open to work" badge in the hero
  resumeUrl: "#", // link to a PDF of your CV, or "#" to hide the button

  about: [
    "Placeholder: a short paragraph about who you are, what you build, and what you care about as an engineer.",
    "Placeholder: a second paragraph about your experience, the kind of teams or clients you've worked with, and what you're looking for next.",
  ],

  stats: [
    { value: "5+", label: "Years building for the web" },
    { value: "20+", label: "Projects shipped" },
    { value: "10+", label: "Happy clients" },
  ],

  skills: [
    { group: "Backend", items: ["Node.js", "Express", "Go", "Python", "Django", "Flask", "REST APIs"] },
    { group: "Frontend", items: ["React", "Next.js", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
    { group: "Data", items: ["MySQL", "PostgreSQL", "Sequelize", "Redis"] },
    { group: "Tools", items: ["Git", "Docker", "Linux", "PM2", "CI/CD"] },
  ],

  projects: [
    {
      title: "Project Management System",
      description:
        "Placeholder: an ERP-style project management platform with role-based access, file uploads, reporting and email notifications.",
      tags: ["Node.js", "Express", "MySQL", "React"],
      repo: "https://github.com/faysalzaid/pms-owda-backend",
      live: "",
      featured: true,
    },
    {
      title: "Web Stress Tester",
      description:
        "Placeholder: a load-testing tool that fires concurrent HTTP requests from a Go backend and charts results in a Streamlit UI.",
      tags: ["Go", "Python", "Streamlit"],
      repo: "https://github.com/faysalzaid/WebTester",
      live: "",
      featured: true,
    },
    {
      title: "Exam System",
      description: "Placeholder: an online examination module built on the Odoo framework.",
      tags: ["Python", "Odoo"],
      repo: "https://github.com/faysalzaid/exam-system",
      live: "",
    },
    {
      title: "Regional Climate API",
      description: "Placeholder: an API that scrapes and serves climate and news data for a region.",
      tags: ["Node.js", "Express", "Cheerio"],
      repo: "https://github.com/faysalzaid/somali-news-api",
      live: "",
    },
    {
      title: "Admin Dashboard",
      description: "Placeholder: a responsive React dashboard with routing and a clean component system.",
      tags: ["React", "Tailwind CSS"],
      repo: "https://github.com/faysalzaid/celluDash",
      live: "",
    },
    {
      title: "Price Tracker",
      description: "Placeholder: a Django app that tracks product prices over time.",
      tags: ["Python", "Django"],
      repo: "https://github.com/faysalzaid/price_tracker",
      live: "",
    },
  ],

  experience: [
    {
      role: "Placeholder: Senior Backend Developer",
      company: "Company name",
      period: "2023 — Present",
      points: [
        "Placeholder: what you owned and the impact it had.",
        "Placeholder: a measurable result, e.g. cut response times by 40%.",
      ],
    },
    {
      role: "Placeholder: Full-Stack Developer",
      company: "Company name",
      period: "2021 — 2023",
      points: ["Placeholder: key responsibility.", "Placeholder: notable achievement."],
    },
  ],

  contact: {
    email: "you@example.com",
    github: "https://github.com/faysalzaid",
    linkedin: "", // full LinkedIn URL, or leave empty to hide
    twitter: "", // full X/Twitter URL, or leave empty to hide
  },
};
