export interface Project {
  title: string;
  tech: string[];
  points: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface ResumeData {
  name: string;
  title: string;
  contact: {
    location: string;
    phone: string;
    email: string;
    github: string;
    linkedin: string;
  };
  summary: string;
  skills: {
    languages: string[];
    frontend: string[];
    backend: string[];
    databases: string[];
    ai_cloud: string[];
    tools: string[];
    concepts: string[];
  };
  experience: Project[];
  education: Education[];
  certifications: string[];
}

export const resumeData: ResumeData = {
  name: "Mustafa Kessaria",
  title: "Entry-Level Software / Web Developer",
  contact: {
    location: "Jamnagar, Gujarat, India",
    phone: "+91-6356484591",
    email: "mustafakessaria226@gmail.com",
    github: "http://github.com/Mustafa226-k",
    linkedin: "http://linkedin.com/in/mustafa-kessaria",
  },
  summary:
    "Enthusiastic BCA graduate and active learner with hands-on experience building full-stack web applications using React.js, Node.js, and Express.js. Proven ability to develop AI-integrated solutions including intelligent chatbots and automated content generation systems using OpenAI API and Generative AI technologies. Experienced in creating responsive user interfaces, RESTful APIs, and database integration with MySQL and Firebase. Additional background in C# and .NET framework for desktop application development. Committed to writing clean, maintainable code and continuously expanding expertise in modern web technologies and artificial intelligence.",
  skills: {
    languages: ["JavaScript", "Python", "C#", "C++", "HTML5", "CSS3"],
    frontend: ["React.js", "Bootstrap", "Responsive Web Design", "DOM Manipulation"],
    backend: ["Node.js", "Express.js", "REST API Development", "C#", ".NET Framework", "ASP.NET Core"],
    databases: ["MySQL", "Firebase Firestore", "SQL Server", "Database Schema Design"],
    ai_cloud: ["OpenAI API", "Generative AI", "Cloudinary", "Firebase Console", "AI Integration"],
    tools: ["Git", "GitHub", "VS Code", "Visual Studio", "SQL Server Management Studio", "Postman"],
    concepts: ["Full-Stack Development", "MERN Stack", "CRUD Operations", "Authentication & Authorization", "OOP", "Version Control", "Agile Methodology"],
  },
  experience: [
    {
      title: "AI-Powered Clothing E-Commerce Platform",
      tech: ["React.js", "Node.js", "Express.js", "OpenAI API", "Cloudinary", "Firebase Authentication", "Git"],
      points: [
        "Built full-stack e-commerce application with React.js frontend and Node.js/Express.js REST API backend",
        "Developed AI-powered product description generator in admin panel using OpenAI API for automated SEO-friendly content",
        "Implemented intelligent customer support chatbot with OpenAI integration for real-time query resolution",
        "Integrated Cloudinary for optimized image upload, storage, and CDN delivery of product media",
        "Created secure user authentication with Firebase supporting Email/Password and Google OAuth sign-in",
        "Designed responsive UI with reusable React components and mobile-first approach",
      ],
    },
    {
      title: "Inventory Management System",
      tech: ["C#", ".NET Framework", "MySQL", "Windows Forms", "Visual Studio", "Git"],
      points: [
        "Developed desktop inventory management application using C# and .NET Framework with Windows Forms UI",
        "Designed relational MySQL database schema for efficient product tracking and stock management",
        "Implemented complete CRUD operations with input validation and error handling",
        "Applied object-oriented design principles for modular and maintainable codebase",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Shree H.J. Doshi Information Technology Bhavan's, Saurashtra University, Jamnagar, Gujarat",
      year: "2026",
    },
    {
      degree: "Higher Secondary Certificate (12th - GSEB)",
      institution: "Shri L.G. Haria School",
      year: "2023",
    },
    {
      degree: "Secondary School Certificate (10th - GSEB)",
      institution: "Shri L.G. Haria School",
      year: "2020",
    },
  ],
  certifications: [
    "React.js Fundamentals",
    "Node.js & Express.js",
    "Full-Stack Web Development",
    "Generative AI & OpenAI API",
    "C# and .NET Fundamentals",
    "SQL & Database Management",
    "Git & GitHub Version Control",
    "Firebase & Cloud Services",
  ],
};
