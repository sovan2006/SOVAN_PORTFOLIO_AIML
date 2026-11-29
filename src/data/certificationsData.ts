import { EducationItem, CertificationItem } from "@/types/portfolio";

export const educationData: EducationItem[] = [
  {
    id: "edu-mdu",
    degree: "B.Tech in Computer Science & Engineering (CGPA: 7.00 / 10.00)",
    institution: "Maharshi Dayanand University (MDU)",
    period: "2024 – 2028",
    location: "Rohtak, Haryana, India",
    highlights: [
      "Specialization in Computer Science & Engineering with core focus on Machine Learning, Deep Learning, and Data Structures.",
      "Rigorous coursework in Data Structures & Algorithms (DSA), Object-Oriented Programming, and Mathematics for ML.",
      "Captain, College Football Team: Led a 15+ member squad in inter-college tournaments through strategic coordination."
    ]
  },
  {
    id: "edu-highschool",
    degree: "Senior Secondary (XII: 82.40%) & Secondary (X: 89.00%)",
    institution: "Barachira P. B. High School",
    period: "2022 – 2024",
    location: "West Bengal, India",
    highlights: [
      "Senior Secondary (XII), WBCHSE, Science Stream: 82.40%",
      "Secondary (X), WBBSE: 89.00%",
      "Strong foundation in Mathematics, Physics, and analytical problem-solving."
    ]
  }
];

export const certificationsData: CertificationItem[] = [
  {
    id: "cert-coursera-ds-ml",
    title: "Data Science and Machine Learning",
    issuer: "Coursera",
    issueDate: "2025",
    skillsCovered: ["Data Analysis", "Machine Learning", "Model Evaluation", "Scikit-Learn"]
  },
  {
    id: "cert-prompt-eng",
    title: "Prompt Engineering",
    issuer: "St Andrew's Institute of Technology and Management",
    issueDate: "2025",
    skillsCovered: ["Prompt Engineering", "Large Language Models", "RAG Architecture", "Context Optimization"]
  },
  {
    id: "cert-codetantra-python",
    title: "Python Programming (3x Certifications)",
    issuer: "Codetantra",
    issueDate: "2025",
    skillsCovered: ["Python", "Data Structures & Algorithms", "OOP", "Modular Architecture"]
  },
  {
    id: "cert-apna-aiml",
    title: "AI / Machine Learning Specialization",
    issuer: "APNA College",
    issueDate: "2026",
    skillsCovered: ["Deep Learning", "CNNs / YOLO", "PyTorch / TensorFlow", "Computer Vision"]
  }
];

export const achievementsData = [
  {
    title: "Captain, College Football Team",
    description: "Led a 15+ member squad in inter-college tournaments through strategic planning and on-field coordination."
  },
  {
    title: "150+ DSA Problems Solved",
    description: "Solved 150+ Data Structures and Algorithms problems across arrays, strings, recursion, searching, sorting, and hashing."
  },
  {
    title: "Hackathon Rapid Prototyping",
    description: "Led and collaborated on AI/ML solutions across multiple hackathons, driving from ideation to working prototypes."
  }
];
