import { ExperienceItem } from "@/types/portfolio";

export const experienceData: ExperienceItem[] = [
  {
    id: "exp-suvidha",
    role: "Machine Learning Intern",
    company: "Suvidha Foundation",
    location: "Remote / India",
    period: "Feb 2026 – Apr 2026",
    type: "Internship",
    description: [
      "Trained and validated YOLO-based deep learning models for object detection on agricultural image datasets using Python and PyTorch, improving detection quality through iterative architecture and hyperparameter tuning.",
      "Preprocessed and annotated large-scale image datasets to build clean, well-labeled training and validation splits.",
      "Ran GPU-accelerated experimentation on Kaggle and Google Colab, benchmarking models with accuracy, precision, recall, and mAP metrics.",
      "Recognized as a top performer and awarded an official Letter of Recommendation for strategic thinking and consistent delivery."
    ],
    technologies: ["Python", "PyTorch", "YOLO", "Computer Vision", "Kaggle", "Google Colab", "Data Annotation"]
  },
  {
    id: "exp-ai-research",
    role: "AI/ML Project Developer & Researcher",
    company: "Autonomous Engineering",
    location: "Gurgaon, Haryana, India",
    period: "2024 – Present",
    type: "Research",
    description: [
      "Architected end-to-end Machine Learning and Generative AI systems, including RAG PDF Knowledge Assistants, Plant Disease Classifiers (95.7% accuracy), and fraud classification pipelines.",
      "Implemented hybrid vector search combining dense embeddings with BM25 via Reciprocal Rank Fusion to reduce LLM hallucinations.",
      "Solved 150+ Data Structures and Algorithms problems across arrays, strings, recursion, searching, sorting, and hashing.",
      "Led and collaborated on AI/ML solutions in collegiate hackathons from ideation to live deployed prototypes."
    ],
    technologies: ["Python", "PyTorch", "TensorFlow", "LangChain", "FastAPI", "Flask", "Docker", "ChromaDB"]
  }
];
