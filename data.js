// Edit this file with your real data. You can safely commit without secrets.
window.PORTFOLIO_DATA = {
  name: "Saujanya Mirge",
  role: "Software Engineer",
  location: "India",
  email: "saujanyamirge@gmail.com",
  github: "https://github.com/saujanyamirge23",
  linkedin: "https://www.linkedin.com/in/saujanyamirge/",
  leetcode: "https://leetcode.com/u/saujanyamirge/",
  phone: "9604651678",
  summary: "Software Developer with strong foundations in Java, Spring Boot, Hibernate, MySQL, and React. Experienced building RESTful systems and clean, scalable UIs.",
  skills: [
    "Java (Core, Advanced, Java 8, 21)",
    "Python",
    "Spring Boot", "JDBC", "Hibernate", "Collections", "Microservices",
    "HTML5 & CSS3", "React",
    "MySQL", "Hibernate", "JPA",
    "GitHub", "Eclipse", "VS Code", "Postman", "Spring Tool Suite", "MySQL Workbench",
    "REST APIs", "FAST APIs", "AI tools (ChatGPT, Gemini)",
    "OOP", "Data Structures & Algorithms", "Multithreading"
  ],
  projects: [
    {
      name: "Hotel Management System",
      summary: "Built a RESTful backend to manage guest registration, chef data, and table registrations; implemented CRUD for customers and reservations using Spring Boot + Hibernate; designed a normalized MySQL schema and integrated via JPA/JDBC; applied layered architecture (Controller, Service, Repository).",
      tech: ["Spring Boot", "MySQL", "Hibernate", "Spring Data JPA", "JPA", "JDBC"]
    },
    {
      name: "AI-Based Email Reply Generator (Full-Stack | Spring Boot + Gemini API)",
      summary: "Backend service that generates context-aware email replies using Gemini API. Designed RESTful APIs in Spring Boot to handle input, prompt generation, and AI response retrieval; integrated Gemini API with secure auth to produce smart, personalized replies.",
      tech: ["Spring Boot", "React.js", "REST APIs", "Gemini API"]
    }
  ],
  education: [
    { school: "NBN Sinhgad Technical Institutes Campus", degree: "Bachelor of Computer Engineering", years: "2021 – 2025", score: "7.72" },
    { school: "Matoshree Junior College", degree: "Higher Secondary School", years: "2020 – 2021", score: "86%" },
    { school: "Matoshree High School", degree: "Senior Secondary School", years: "2018 – 2019", score: "82%" }
  ],
  certificates: [
    { title: "Java Full Stack Development", org: "Udemy", year: "" },
    { title: "SQL", org: "Udemy", year: "" }
  ],
  achievements: [
    "Solved 100+ coding problems on LeetCode.",
    "Earned \"50 Days Coding Streak\" badge on LeetCode."
  ],
  photo: "assets/profile.jpg",
  cv: {
    // Google Drive file: 1iR5OyaXZZamrYFQhfd779AmZN3tNmo69
    preview: "https://drive.google.com/file/d/1iR5OyaXZZamrYFQhfd779AmZN3tNmo69/preview",
    download: "https://drive.google.com/uc?export=download&id=1iR5OyaXZZamrYFQhfd779AmZN3tNmo69"
  }
};

// Theme preference persistence (default to dark)
(function () {
  const saved = localStorage.getItem("theme");
  const mode = saved || 'dark';
  if (mode === 'light') document.documentElement.classList.add('light');
  else document.documentElement.classList.remove('light');
})();
