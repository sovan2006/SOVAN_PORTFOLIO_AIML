import { SkillGroup } from "@/types/portfolio";

export const skillsData: SkillGroup[] = [
  {
    id: "ai-ml",
    title: "Machine Learning & Core Data Science",
    description: "Supervised & unsupervised learning, statistical analysis, feature engineering, and model evaluation.",
    skills: [
      { name: "Python", level: "Advanced", highlight: true },
      { name: "Scikit-Learn", level: "Advanced", highlight: true },
      { name: "Pandas & NumPy", level: "Advanced", highlight: true },
      { name: "Supervised & Unsupervised Learning", level: "Advanced", highlight: true },
      { name: "Feature Engineering & Scaling", level: "Advanced" },
      { name: "Model Evaluation (ROC-AUC / F1)", level: "Advanced", highlight: true },
      { name: "Hyperparameter Tuning", level: "Proficient" },
      { name: "SMOTE & Imbalanced Learning", level: "Advanced" }
    ]
  },
  {
    id: "deep-learning-vision",
    title: "Deep Learning & Computer Vision",
    description: "Deep neural architectures, YOLO object detection, CNNs, transfer learning, and image annotation.",
    skills: [
      { name: "PyTorch", level: "Advanced", highlight: true },
      { name: "TensorFlow & Keras", level: "Proficient", highlight: true },
      { name: "YOLO (v5/v8) Object Detection", level: "Advanced", highlight: true },
      { name: "CNNs & EfficientNet", level: "Advanced", highlight: true },
      { name: "Computer Vision (OpenCV)", level: "Advanced" },
      { name: "Transfer Learning", level: "Advanced" },
      { name: "Data Annotation & Preprocessing", level: "Advanced" },
      { name: "RNNs & LSTM Networks", level: "Proficient" }
    ]
  },
  {
    id: "nlp-rag",
    title: "Generative AI, LLMs & Prompt Engineering",
    description: "Retrieval-Augmented Generation, vector embeddings, prompt engineering, and conversational AI pipelines.",
    skills: [
      { name: "Retrieval-Augmented Generation (RAG)", level: "Advanced", highlight: true },
      { name: "Prompt Engineering", level: "Advanced", highlight: true },
      { name: "LangChain", level: "Advanced", highlight: true },
      { name: "Large Language Models (LLMs)", level: "Advanced", highlight: true },
      { name: "Reciprocal Rank Fusion (RRF)", level: "Advanced" },
      { name: "Hugging Face & Transformers", level: "Advanced" },
      { name: "Dense & BM25 Hybrid Search", level: "Advanced" },
      { name: "Groq, OpenAI & Gemini APIs", level: "Advanced", highlight: true }
    ]
  },
  {
    id: "fullstack-backend",
    title: "Backend, Frameworks & Core CS",
    description: "Production web backends, API deployment, Streamlit prototyping, and solid computer science fundamentals.",
    skills: [
      { name: "Flask", level: "Advanced", highlight: true },
      { name: "FastAPI", level: "Advanced", highlight: true },
      { name: "Streamlit", level: "Advanced", highlight: true },
      { name: "Data Structures & Algorithms (DSA)", level: "Advanced", highlight: true },
      { name: "Object-Oriented Programming (OOP)", level: "Advanced" },
      { name: "REST APIs", level: "Advanced" },
      { name: "TypeScript & Next.js", level: "Proficient" },
      { name: "Tailwind CSS", level: "Proficient" }
    ]
  },
  {
    id: "databases",
    title: "Vector Stores & Data Storage",
    description: "High-dimensional vector databases, persistent semantic indexes, and relational storage.",
    skills: [
      { name: "ChromaDB", level: "Advanced", highlight: true },
      { name: "FAISS", level: "Advanced", highlight: true },
      { name: "Vector Embeddings Storage", level: "Advanced" },
      { name: "PostgreSQL", level: "Proficient" },
      { name: "SQLite", level: "Advanced" },
      { name: "Data Serialization & JSON", level: "Advanced" }
    ]
  },
  {
    id: "devops-tools",
    title: "Platforms, GPU Workloads & Tooling",
    description: "GPU-accelerated experimentation, containerization, cloud deployment, and version control.",
    skills: [
      { name: "Git & GitHub", level: "Advanced", highlight: true },
      { name: "Google Colab (GPU)", level: "Advanced", highlight: true },
      { name: "Kaggle", level: "Advanced", highlight: true },
      { name: "Jupyter Notebook", level: "Advanced" },
      { name: "Docker", level: "Proficient", highlight: true },
      { name: "Railway Cloud Deployment", level: "Advanced" },
      { name: "Linux / Shell", level: "Advanced" }
    ]
  }
];
