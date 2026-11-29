"use client";

import React, { FormEvent, useEffect, useState } from "react";
import Image from "next/image";

type IconName =
  | "arrow"
  | "brain"
  | "check"
  | "code"
  | "copy"
  | "database"
  | "external"
  | "github"
  | "layers"
  | "linkedin"
  | "mail"
  | "menu"
  | "spark"
  | "terminal"
  | "x";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    brain: (
      <>
        <path d="M9.5 4.5A3.5 3.5 0 0 0 6 8v.5a3.5 3.5 0 0 0 0 7V16a3.5 3.5 0 0 0 3.5 3.5M14.5 4.5A3.5 3.5 0 0 1 18 8v.5a3.5 3.5 0 0 1 0 7V16a3.5 3.5 0 0 1-3.5 3.5M9.5 4.5c0-2 1.2-3 2.5-3s2.5 1 2.5 3v15c0 2-1.2 3-2.5 3s-2.5-1-2.5-3v-15Z" />
        <path d="M6 8.5h3.5M18 8.5h-3.5M6 15.5h3.5M18 15.5h-3.5" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    code: (
      <>
        <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />
      </>
    ),
    copy: (
      <>
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" />
      </>
    ),
    external: (
      <>
        <path d="M15 4h5v5M10 14 20 4M20 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h6" />
      </>
    ),
    github: (
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.2.5S18.1.1 15 1.9a13.4 13.4 0 0 0-7 0C4.9.1 3.8.5 3.8.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4" />
    ),
    layers: (
      <>
        <path d="m12 2 9 5-9 5-9-5 9-5Z" />
        <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
      </>
    ),
    linkedin: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2z" />
        <path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    spark: (
      <>
        <path d="m12 3 1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7L12 3Z" />
        <path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
      </>
    ),
    terminal: (
      <>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </>
    ),
    x: <path d="m6 6 12 12M18 6 6 18" />,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  icon: IconName;
  problem: string;
  solution: string;
  architecture: string;
  stack: string[];
  features: string[];
  tone: "blue" | "violet" | "cyan" | "magenta" | "green";
  githubUrl: string;
  liveDemoUrl?: string;
  metrics?: { label: string; value: string }[];
  imageUrl?: string;
  imageAlt?: string;
}

const projects: ProjectItem[] = [
  {
    id: "plant-disease-detection",
    title: "AI-Powered Plant Disease Detection",
    category: "Computer Vision",
    icon: "brain",
    problem: "Early crop disease diagnosis is critical to prevent widespread agricultural harvest loss, yet expert pathology labs are inaccessible to most farmers.",
    solution: "An EfficientNetB0 transfer learning web application trained on 54,305+ PlantVillage leaf images across 38 classes, delivering 95.7% accuracy with confidence scores.",
    architecture: "PlantVillage Dataset (54,305+ images) -> Data Augmentation -> EfficientNetB0 Feature Extractor -> Flask Backend -> Railway Cloud Deployment",
    stack: ["Python", "PyTorch", "EfficientNetB0", "Flask", "Railway"],
    features: [
      "95.7% classification accuracy across 38 distinct crop condition classes",
      "Trained on the PlantVillage dataset (54,305+ images, 38 classes)",
      "Instant confidence-scored predictions via interactive web interface",
      "Live cloud deployment on Railway with sub-second inference"
    ],
    tone: "green",
    githubUrl: "https://github.com/sovan2006/plant-disease-detection",
    liveDemoUrl: "https://plant-disease-detection.up.railway.app",
    metrics: [{ label: "Accuracy", value: "95.7%" }, { label: "Dataset Size", value: "54,305+ Images" }, { label: "Classes", value: "38 Pathologies" }],
    imageUrl: "/assets/projects/plant-disease-detection.jpg",
    imageAlt: "AI-Powered Plant Disease Detection - 3D leaf pathology scanning interface with confidence score HUD"
  },
  {
    id: "ai-knowledge-assistant-rag",
    title: "AI Knowledge Assistant (RAG)",
    category: "Generative AI",
    icon: "spark",
    problem: "Standard LLMs hallucinate when asked specific questions about enterprise documents and cannot provide verified source citations.",
    solution: "A Retrieval-Augmented Generation chatbot combining dense semantic search with BM25 via Reciprocal Rank Fusion to eliminate hallucinations.",
    architecture: "Document Ingestion -> Recursive Text Chunking -> Vector Embeddings -> ChromaDB & FAISS -> Reciprocal Rank Fusion -> Groq / OpenAI / Gemini Backends -> Streamlit UI",
    stack: ["LangChain", "Streamlit", "ChromaDB", "FAISS", "Groq / OpenAI / Gemini"],
    features: [
      "Reciprocal Rank Fusion (RRF) combining dense vector search and BM25",
      "Recursive character chunking with persistent vector storage (ChromaDB / FAISS)",
      "Multi-LLM backend flexibility supporting Groq, OpenAI, and Google Gemini",
      "Source-attributed answers with strict ground-truth document citations"
    ],
    tone: "cyan",
    githubUrl: "https://github.com/sovan2006/ai-knowledge-assistant-rag",
    liveDemoUrl: "https://rag-knowledge-assistant.streamlit.app",
    metrics: [{ label: "Search Strategy", value: "Hybrid (Dense + BM25)" }, { label: "Fusion", value: "RRF Algorithm" }],
    imageUrl: "/assets/projects/ai-knowledge-assistant-rag.jpg",
    imageAlt: "AI Knowledge Assistant (RAG) - 3D holographic document intelligence and vector retrieval graph"
  },
  {
    id: "sonar-rock-vs-mine-prediction",
    title: "SONAR: Rock vs. Mine Prediction",
    category: "Machine Learning",
    icon: "layers",
    problem: "Distinguishing underwater explosive mines from natural rock structures is a critical maritime security challenge with subtle acoustic sensor signatures.",
    solution: "A regularized Logistic Regression classification pipeline trained on 60 sensor frequency bands with comprehensive correlation analysis and confusion matrix validation.",
    architecture: "60-Band Sonar Acoustic Signals -> Correlation Analysis -> Feature Preprocessing -> Logistic Regression -> Confusion Matrix & Precision-Recall",
    stack: ["Python", "Scikit-Learn", "Logistic Regression", "NumPy", "Pandas"],
    features: [
      "60-band acoustic frequency signal analysis and preprocessing",
      "Correlation matrix exploration isolating key acoustic frequencies",
      "Logistic Regression classification model with high accuracy",
      "Rigorous validation via confusion matrix and accuracy metrics"
    ],
    tone: "magenta",
    githubUrl: "https://github.com/sovan2006/sonar-rock-vs-mine-prediction",
    metrics: [{ label: "Model", value: "Logistic Regression" }, { label: "Inputs", value: "60 Freq Bands" }],
    imageUrl: "/assets/projects/sonar-rock-vs-mine-prediction.jpg",
    imageAlt: "SONAR: Rock vs. Mine Prediction - Underwater acoustic chirp frequency scanning visualization"
  },
  {
    id: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    category: "Machine Learning",
    icon: "database",
    problem: "Financial fraud represents an extreme class imbalance (<0.2%), where conventional models default to the majority class and miss fraudulent activity.",
    solution: "A resilient classification pipeline applying feature scaling and SMOTE oversampling, benchmarked across multiple algorithms with ROC-AUC and Precision/Recall.",
    architecture: "Transaction Stream -> Feature Scaling -> SMOTE Resampling -> Multi-Algorithm Classification -> Precision-Recall & ROC-AUC Validation",
    stack: ["Python", "Scikit-Learn", "SMOTE", "Pandas", "NumPy"],
    features: [
      "Synthetic Minority Over-sampling Technique (SMOTE) resolving severe class imbalance",
      "Multi-algorithm comparison across Scikit-learn models",
      "Comprehensive evaluation: Precision, Recall, F1-score, ROC-AUC, and Confusion Matrix",
      "Automated feature scaling and anomaly preprocessing pipeline"
    ],
    tone: "blue",
    githubUrl: "https://github.com/sovan2006/credit-card-fraud-detection",
    metrics: [{ label: "Imbalance Fix", value: "SMOTE Oversampling" }, { label: "Evaluation", value: "ROC-AUC & Confusion Matrix" }],
    imageUrl: "/assets/projects/credit-card-fraud-detection.jpg",
    imageAlt: "Credit Card Fraud Detection - 3D digital transaction ledger anomaly detection pulse"
  },
  {
    id: "yolo-agricultural-detection",
    title: "Agricultural YOLO Vision Pipeline",
    category: "Computer Vision",
    icon: "code",
    problem: "Precision agriculture demands automated object detection robust against varying field lighting, foliage density, and camera orientations.",
    solution: "Deep YOLO object detection models fine-tuned on agricultural datasets using PyTorch, Kaggle, and Google Colab GPUs during internship at Suvidha Foundation.",
    architecture: "Agricultural Image Dataset -> Annotation & Augmentation -> YOLO Deep Vision Network -> GPU Experimentation (Kaggle/Colab) -> Validation (mAP)",
    stack: ["Python", "PyTorch", "YOLO", "Computer Vision", "Kaggle", "Google Colab"],
    features: [
      "Fine-tuned YOLO-based deep architectures for agricultural object detection",
      "Preprocessed and annotated large-scale image datasets for clean train/val splits",
      "GPU-accelerated experimentation benchmarking accuracy, precision, recall, and mAP",
      "Recognized with official Letter of Recommendation from Suvidha Foundation"
    ],
    tone: "violet",
    githubUrl: "https://github.com/sovan2006/agricultural-yolo-detection",
    metrics: [{ label: "Model Family", value: "YOLO Deep Vision" }, { label: "Training", value: "Kaggle / Colab GPU" }],
    imageUrl: "/assets/projects/yolo-agricultural-detection.jpg",
    imageAlt: "Agricultural YOLO Vision Pipeline - Real-time robotic crop detection with bounding boxes"
  },
  {
    id: "ai-interview-platform",
    title: "AI Interview Platform",
    category: "Full Stack AI",
    icon: "spark",
    problem: "Technical interview preparation often lacks timely, structured, and objective performance feedback.",
    solution: "An autonomous mock interview environment with Whisper speech-to-text, LLM rubric evaluation, and real-time scorecards.",
    architecture: "Next.js App Router -> WebSocket Audio -> FastAPI Backend -> LangChain LLM Orchestration -> Whisper Speech-to-Text -> PostgreSQL Store",
    stack: ["React", "FastAPI", "Python", "Whisper", "LangChain"],
    features: [
      "Dynamic difficulty adaptation based on candidate performance",
      "Real-time audio transcription and voice sentiment assessment",
      "Rubric-based technical and behavioral scoring analytics",
      "Tailored question tracks for AI/ML, Full-Stack, and Systems"
    ],
    tone: "violet",
    githubUrl: "https://github.com/sovan2006/ai-interview-platform",
    liveDemoUrl: "https://github.com/sovan2006/ai-interview-platform",
    metrics: [{ label: "Evaluation Latency", value: "< 1.4s" }, { label: "Feedback Accuracy", value: "94%" }],
    imageUrl: "/assets/projects/ai-interview-platform.jpg",
    imageAlt: "AI Interview Platform - Intelligent virtual mock interview studio with real-time waveform scoring"
  },
  {
    id: "bharat-translate-ai",
    title: "BharatTranslate-AI",
    category: "Generative AI",
    icon: "layers",
    problem: "Language barriers and colloquial code-mixing limit access to digital services across diverse Indian linguistic regions.",
    solution: "A fine-tuned neural translation and phonetic transliteration engine tailored for 12+ official Indic languages.",
    architecture: "React Frontend -> Python REST API -> Hugging Face Transformers -> ONNX Runtime -> IndicNLP Tokenizer",
    stack: ["Python", "PyTorch", "Transformers", "FastAPI", "React"],
    features: [
      "Zero-shot and few-shot translation across 12+ Indic languages",
      "Phonetic script transliteration (Roman script to Devanagari, Bengali, etc.)",
      "Code-mixed colloquial text normalization (Hinglish, Benglish)",
      "Low-latency edge inference via ONNX model quantization"
    ],
    tone: "blue",
    githubUrl: "https://github.com/sovan2006/bharat-translate-ai",
    metrics: [{ label: "Languages", value: "12+" }, { label: "BLEU Score", value: "38.4" }],
    imageUrl: "/assets/projects/bharat-translate-ai.jpg",
    imageAlt: "BharatTranslate-AI - Multilingual Indic neural translation interface with script typography"
  },
  {
    id: "ai-text-summarizer",
    title: "AI Text Summarizer",
    category: "Generative AI",
    icon: "spark",
    problem: "Professionals and researchers face information overload when digesting lengthy whitepapers and technical reports.",
    solution: "A transformer-based abstractive and extractive summarization engine condensing complex documents into concise takeaways.",
    architecture: "Document Input -> Chunked Window Aggregator -> BART/T5 Transformer -> Named Entity Filter -> Markdown Export",
    stack: ["Python", "Hugging Face", "BART", "FastAPI", "React"],
    features: [
      "Configurable compression ratios (concise, balanced, in-depth)",
      "Automatic key takeaways and named entity extraction",
      "URL article scraping and document file upload support",
      "Exportable formatted summary briefs"
    ],
    tone: "violet",
    githubUrl: "https://github.com/sovan2006/ai-text-summarizer",
    metrics: [{ label: "ROUGE-1 F1", value: "44.2" }, { label: "Speed", value: "1.2s/page" }],
    imageUrl: "/assets/projects/ai-text-summarizer.jpg",
    imageAlt: "AI Text Summarizer - Transformer document synthesis and key takeaway extraction"
  },
  {
    id: "loan-approval-prediction",
    title: "Loan Approval Prediction",
    category: "Machine Learning",
    icon: "database",
    problem: "Manual loan appraisal is slow, while opaque black-box models risk demographic bias and regulatory non-compliance.",
    solution: "An explainable underwriting pipeline leveraging LightGBM and TreeSHAP to deliver rapid, fair credit risk assessments.",
    architecture: "Financial Data -> WoE Categorical Encoding -> LightGBM Estimator -> TreeSHAP Explainer -> Audit Dashboard",
    stack: ["Python", "Scikit-Learn", "LightGBM", "SHAP", "Streamlit"],
    features: [
      "Instant multi-tier risk scoring (Approved, Manual Review, High Risk)",
      "Fairness auditing across applicant demographic subgroups",
      "Applicant credit simulation adjusting loan tenure and amounts",
      "Sub-5ms inference latency per evaluation"
    ],
    tone: "cyan",
    githubUrl: "https://github.com/sovan2006/loan-approval-prediction",
    metrics: [{ label: "Model Accuracy", value: "86.7%" }, { label: "Inference Time", value: "< 5ms" }],
    imageUrl: "/assets/projects/loan-approval-prediction.jpg",
    imageAlt: "Loan Approval Prediction - Explainable credit underwriting dashboard with SHAP decision support"
  }
];

const skillGroups = [
  {
    icon: "brain" as IconName,
    title: "AI & Machine Learning",
    text: "Supervised and unsupervised algorithms, feature engineering, imbalanced learning (SMOTE), and metric evaluation.",
    skills: ["Python", "Scikit-Learn", "Pandas", "NumPy", "SMOTE", "Model Evaluation", "EDA", "Statistics"]
  },
  {
    icon: "layers" as IconName,
    title: "Generative AI, LLMs & RAG",
    text: "Retrieval-Augmented Generation, vector embeddings, prompt engineering, and hybrid dense-sparse search.",
    skills: ["LangChain", "Prompt Engineering", "ChromaDB", "FAISS", "RAG", "Groq / OpenAI", "Gemini", "Hugging Face"]
  },
  {
    icon: "code" as IconName,
    title: "Deep Learning & Computer Vision",
    text: "YOLO object detection on agricultural datasets, CNN transfer learning (EfficientNetB0), and GPU training.",
    skills: ["PyTorch", "TensorFlow", "Keras", "YOLO", "EfficientNet", "OpenCV", "Colab / Kaggle", "Image Annotation"]
  },
  {
    icon: "database" as IconName,
    title: "Frameworks, Tools & CS",
    text: "Flask & FastAPI web backends, Streamlit apps, data structures & algorithms (DSA), and containerized deployments.",
    skills: ["Flask", "FastAPI", "Streamlit", "DSA (150+)", "OOP", "Git / GitHub", "Docker", "Railway"]
  }
];

const categories = ["All", "Generative AI", "Computer Vision", "Machine Learning", "Full Stack AI"];

export default function Home() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formMessage, setFormMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [cliOpen, setCliOpen] = useState(false);
  const [cliInput, setCliInput] = useState("");
  const [cliHistory, setCliHistory] = useState<string[]>([
    "Sovan Barik Silver Tech Terminal CLI [v1.0.0]",
    "Type 'help' to inspect commands, or type 'skills', 'projects', 'contact'."
  ]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "experience", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom >= 140;
      });
      if (current) setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // IntersectionObserver for .reveal elements with dynamic filter re-triggering
  useEffect(() => {
    // Immediately mark elements already in view as visible
    const checkImmediate = () => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 150) {
          el.classList.add("visible");
        }
      });
    };
    checkImmediate();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 50px 0px" }
    );

    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filter, cliOpen]);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sovanbarik07@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const submitForm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");
    setFormMessage("");

    const form = e.currentTarget;
    const formData = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
      honeypot: (form.elements.namedItem("honeypot") as HTMLInputElement)?.value || ""
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setFormState("success");
        setFormMessage(data.message || "Thank you for reaching out! Your message was received.");
        form.reset();
      } else {
        setFormState("error");
        setFormMessage(data.error || "Submission failed. Please email sovanbarik07@gmail.com directly.");
      }
    } catch {
      setFormState("error");
      setFormMessage("Network error. Please reach out to sovanbarik07@gmail.com directly.");
    }
  };

  const handleCliSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cmd = cliInput.trim().toLowerCase();
    let reply = "";
    if (cmd === "help") {
      reply = "Commands: whoami, skills, projects, contact, clear, date";
    } else if (cmd === "whoami") {
      reply = "Sovan Barik — AI/ML Engineer specializing in Deep Learning, Computer Vision & RAG.";
    } else if (cmd === "skills") {
      reply = "Skills: Python, PyTorch, TensorFlow, YOLO, EfficientNet, LangChain, RAG, Scikit-Learn, Flask, Streamlit, DSA.";
    } else if (cmd === "projects") {
      reply = "Projects: AI Plant Disease Detection (95.7%), AI Knowledge Assistant (RAG), SONAR Rock vs Mine, Credit Card Fraud (SMOTE), Agricultural YOLO Vision.";
    } else if (cmd === "contact") {
      reply = "Email: sovanbarik07@gmail.com | Phone: +91 96410 56162 | GitHub: github.com/sovan2006 | LinkedIn: linkedin.com/in/sovan-barik-711bba326 | Kaggle: kaggle.com/sovanbarik";
    } else if (cmd === "clear") {
      setCliHistory([]);
      setCliInput("");
      return;
    } else if (cmd === "date") {
      reply = `Current System Timestamp: ${new Date().toISOString()}`;
    } else if (cmd) {
      reply = `Unknown command: '${cmd}'. Type 'help' for available commands.`;
    }

    if (cmd) {
      setCliHistory((prev) => [...prev, `sovan@ai:~$ ${cliInput}`, reply]);
    }
    setCliInput("");
  };

  const shownProjects = projects.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Navigation Header */}
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label="Sovan Barik home">
            <span>S</span>SOVAN<span className="brand-dot">.</span>
          </a>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["home", "about", "skills", "projects", "experience", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className={active === item ? "active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                {item[0].toUpperCase() + item.slice(1)}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
              Let&apos;s connect <Icon name="arrow" size={16} />
            </a>
          </div>
          <button
            className="menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </nav>
      </header>

      <main id="main">
        {/* Hero Section */}
        <section id="home" className="hero section">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow hero-item">
                <span className="status-dot" /> AI Engineering <i /> Full-Stack Development
              </div>
              <p className="hello hero-item">AI/ML Engineer · Full-Stack Developer</p>
              <h1 className="hero-item">
                Hi, I’m Sovan Barik.<span>Building Intelligent Digital Experiences.</span>
              </h1>
              <p className="hero-lead hero-item">
                I build intelligent applications and modern software experiences using AI, machine learning, and full-stack technologies.
              </p>
              <div className="hero-actions hero-item">
                <a className="btn btn-primary" href="#projects">
                  Explore my work <Icon name="arrow" />
                </a>
                <a
                  className="btn btn-secondary"
                  href="/resume.pdf"
                  download="Sovan_Barik_Resume.pdf"
                  title="Download verified resume"
                >
                  Download Resume <Icon name="arrow" />
                </a>
              </div>
              <div className="social-row hero-item">
                <span>Find me online</span>
                <a
                  className="social-link"
                  href="https://github.com/sovan2006"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub profile"
                >
                  <Icon name="github" /> GitHub
                </a>
                <a
                  className="social-link"
                  href="https://linkedin.com/in/sovan-barik-711bba326"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn profile"
                >
                  <Icon name="linkedin" /> LinkedIn
                </a>
                <a
                  className="social-link"
                  href="https://kaggle.com/sovanbarik"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Kaggle profile"
                >
                  <Icon name="layers" /> Kaggle
                </a>
                <button
                  type="button"
                  onClick={() => setCliOpen(!cliOpen)}
                  className="social-link"
                  style={{ background: "none", border: "none", cursor: "pointer" }}
                  title="Toggle interactive terminal CLI"
                >
                  <Icon name="terminal" /> CLI Console
                </button>
              </div>
            </div>

            {/* Visual Mascot Frame */}
            <div className="hero-visual hero-item">
              <div className="visual-frame">
                <div className="frame-label">
                  <span /> SYSTEM.ONLINE
                </div>
                <img
                  src="/assets/sovan-silver-tech-hero.png"
                  alt="Illustrated developer in a silver hoodie working beside an AI robot companion"
                  className="w-full h-auto object-cover"
                />
                <div className="float-card fc-code">
                  <span>AI_MODEL.PY</span>
                  <code>model.predict(data)</code>
                </div>
                <div className="float-card fc-status">
                  <span className="status-dot" /> Intelligence online
                </div>
              </div>
            </div>
          </div>

          {/* Core Toolkit Strip */}
          <div className="container tech-strip hero-item">
            <span>CORE TOOLKIT</span>
            {["Python", "FastAPI", "React", "TypeScript", "TensorFlow", "PyTorch", "SQL"].map((tech) => (
              <div key={tech}>
                <i />
                {tech}
              </div>
            ))}
          </div>

          <a className="scroll-cue" href="#about">
            <span /> Scroll to explore
          </a>
        </section>

        {/* Optional Collapsible Interactive Terminal */}
        {cliOpen && (
          <section className="container py-8 reveal">
            <div
              style={{
                background: "#080b18",
                border: "1px solid rgba(100,116,139,.3)",
                borderRadius: "14px",
                padding: "20px",
                color: "#e2e8f0",
                fontFamily: "monospace",
                boxShadow: "0 20px 50px rgba(15,23,42,.2)"
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid rgba(255,255,255,.1)",
                  paddingBottom: "8px",
                  marginBottom: "12px",
                  fontSize: "12px",
                  color: "#94a3b8"
                }}
              >
                <span>sovan@ai-developer-terminal:~</span>
                <button
                  onClick={() => setCliOpen(false)}
                  style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer" }}
                >
                  <Icon name="x" size={14} />
                </button>
              </div>
              <div style={{ maxHeight: "200px", overflowY: "auto", fontSize: "13px", lineHeight: "1.6" }}>
                {cliHistory.map((item, idx) => (
                  <div key={idx}>{item}</div>
                ))}
              </div>
              <form onSubmit={handleCliSubmit} style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                <span style={{ color: "#38bdf8" }}>sovan@ai:~$</span>
                <input
                  type="text"
                  value={cliInput}
                  onChange={(e) => setCliInput(e.target.value)}
                  placeholder="type command (e.g. 'help', 'skills')..."
                  style={{
                    flex: 1,
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    color: "white",
                    fontFamily: "monospace"
                  }}
                />
              </form>
            </div>
          </section>
        )}

        {/* Section 01: About Me */}
        <section id="about" className="section about">
          <div className="container">
            <div className="section-kicker">01 / About me</div>
            <div className="about-grid reveal">
              <div>
                <h2>
                  At the intersection of<br />
                  <span>intelligence &amp; experience.</span>
                </h2>
              </div>
              <div className="about-copy">
                <p className="large">
                  I’m an AI/ML engineer and full-stack developer with a strong focus on making advanced intelligent systems clear, useful, and production-ready.
                </p>
                <p>
                  My work spans machine learning pipelines, Retrieval-Augmented Generation (RAG) platforms, real-time edge computer vision, and reactive, type-safe web interfaces. I approach each challenge by first understanding the real problem, then architecting the simplest and most dependable technology to solve it well.
                </p>
                <p>
                  I am actively seeking opportunities where I can contribute to ambitious engineering teams, build impactful digital products, and push the boundaries of applied artificial intelligence.
                </p>
                <div className="principles">
                  <div>
                    <strong>01</strong>
                    <span>Think clearly</span>
                    <small>Start with the real-world problem, not the buzzword.</small>
                  </div>
                  <div>
                    <strong>02</strong>
                    <span>Build thoughtfully</span>
                    <small>Balance algorithmic accuracy with human experience.</small>
                  </div>
                  <div>
                    <strong>03</strong>
                    <span>Verify with proof</span>
                    <small>Validate with deterministic evidence and clean code.</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Skills & Capabilities */}
        <section id="skills" className="section skills">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="section-kicker">02 / Capabilities</div>
                <h2>
                  Tools I use to<br />
                  <span>bring ideas to life.</span>
                </h2>
              </div>
              <p>A practical engineering toolkit spanning intelligent systems, robust backends, and engaging web experiences.</p>
            </div>
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card reveal" key={group.title}>
                  <div className="skill-top">
                    <div className="skill-icon">
                      <Icon name={group.icon} size={24} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.text}</p>
                  <div className="tag-list">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03: Selected Work */}
        <section id="projects" className="section projects">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="section-kicker">03 / Selected work</div>
                <h2>
                  Projects built with<br />
                  <span>purpose &amp; curiosity.</span>
                </h2>
              </div>
              <p>Production explorations across applied AI, computer vision, machine learning, and full-stack software.</p>
            </div>

            {/* Filter Buttons */}
            <div className="filters reveal" role="group" aria-label="Filter projects">
              {categories.map((category) => (
                <button
                  key={category}
                  className={filter === category ? "active" : ""}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="project-grid">
              {shownProjects.map((project, index) => (
                <article
                  className={`project-card reveal ${index === 0 && filter === "All" ? "featured" : ""}`}
                  key={project.title}
                  onClick={() => setSelectedProject(project)}
                >
                  <div className={`project-art ${project.tone}`}>
                    {project.imageUrl ? (
                      <div className="project-image-wrapper">
                        <Image
                          src={project.imageUrl}
                          alt={project.imageAlt || `${project.title} - Silver Tech 3D Architecture Visual`}
                          fill
                          sizes={index === 0 && filter === "All" ? "(max-width: 980px) 100vw, 60vw" : "(max-width: 980px) 100vw, 33vw"}
                          priority={index < 2}
                          className="project-cover-image"
                        />
                        <div className="project-image-overlay" />
                      </div>
                    ) : (
                      <>
                        <div className="project-grid-lines" />
                        <Icon name={project.icon} size={index === 0 ? 72 : 48} />
                      </>
                    )}
                    <div className="art-chip">{project.category}</div>
                  </div>
                  <div className="project-content">
                    <div className="project-number">0{projects.indexOf(project) + 1}</div>
                    <h3>{project.title}</h3>
                    <p>{project.problem}</p>
                    <div className="tag-list">
                      {project.stack.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <button className="text-link">
                      View case study <Icon name="arrow" size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 04: Journey & Experience */}
        <section id="experience" className="section journey">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <div className="section-kicker">04 / Journey</div>
                <h2>
                  Learning, building,<br />
                  <span>moving forward.</span>
                </h2>
              </div>
              <p>A focused path through computer science, software engineering, and applied artificial intelligence.</p>
            </div>
            <div className="journey-layout reveal">
              <div className="journey-intro">
                <span className="mini-label">CURRENT DIRECTION</span>
                <h3>Ready for the next meaningful challenge.</h3>
                <p>
                  I’m actively looking for roles and collaborations where I can contribute across AI/ML engineering and modern full-stack product development.
                </p>
                <a href="#contact" className="text-link">
                  Start a conversation <Icon name="arrow" />
                </a>
              </div>
              <div className="timeline">
                <div className="timeline-item active">
                  <span className="timeline-dot" />
                  <div className="timeline-meta">INTERNSHIP · FEB 2026 – APR 2026</div>
                  <h3>Machine Learning Intern · Suvidha Foundation</h3>
                  <p>
                    Trained and validated YOLO-based deep learning models for object detection on agricultural image datasets using Python and PyTorch. Preprocessed and annotated large-scale image datasets, ran GPU-accelerated experimentation on Kaggle and Google Colab, and earned an official Letter of Recommendation.
                  </p>
                  <div className="tag-list">
                    <span>Python</span>
                    <span>PyTorch</span>
                    <span>YOLO</span>
                    <span>Computer Vision</span>
                    <span>Kaggle</span>
                    <span>Colab</span>
                  </div>
                </div>

                <div className="timeline-item">
                  <span className="timeline-dot" />
                  <div className="timeline-meta">EDUCATION · 2024 – 2028</div>
                  <h3>B.Tech in Computer Science &amp; Engineering (CGPA: 7.00)</h3>
                  <p>
                    Maharshi Dayanand University (MDU), Rohtak, Haryana. Rigorous curriculum in Machine Learning, Deep Learning, and Data Structures. Captain of the College Football Team leading a 15+ member squad.
                  </p>
                  <div className="tag-list">
                    <span>MDU Rohtak</span>
                    <span>B.Tech CSE</span>
                    <span>CGPA: 7.00</span>
                    <span>DSA</span>
                    <span>Football Captain</span>
                  </div>
                </div>

                <div className="timeline-item">
                  <span className="timeline-dot" />
                  <div className="timeline-meta">SCHOOLING · 2022 – 2024</div>
                  <h3>Barachira P. B. High School</h3>
                  <p>
                    Senior Secondary (XII), WBCHSE, Science Stream: 82.40% · Secondary (X), WBBSE: 89.00%. Strong academic grounding in Mathematics, Physics, and analytical reasoning.
                  </p>
                  <div className="tag-list">
                    <span>XII Science (82.4%)</span>
                    <span>X Board (89.0%)</span>
                    <span>WBCHSE</span>
                    <span>WBBSE</span>
                  </div>
                </div>

                <div className="timeline-item">
                  <span className="timeline-dot" />
                  <div className="timeline-meta">CERTIFICATIONS &amp; ACHIEVEMENTS</div>
                  <h3>Verified Credentials &amp; Algorithmic Depth</h3>
                  <p>
                    Data Science and Machine Learning (Coursera, 2025) · Prompt Engineering (St Andrew&apos;s Institute of Technology and Management, 2025) · Python Programming 3x (Codetantra, 2025) · AI/ML (APNA College, 2026) · 150+ DSA Problems Solved · Hackathon Prototyping.
                  </p>
                  <div className="tag-list">
                    <span>Coursera</span>
                    <span>Prompt Eng</span>
                    <span>Codetantra 3x</span>
                    <span>APNA College</span>
                    <span>150+ DSA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Resume CTA */}
        <section className="section resume-cta">
          <div className="container">
            <div className="cta-panel reveal">
              <div className="cta-glow" />
              <div>
                <div className="section-kicker">ENGINEERING WHAT&apos;S NEXT</div>
                <h2>
                  Engineering intelligent solutions.<br />
                  <span>Building what’s next.</span>
                </h2>
              </div>
              <div>
                <p>
                  Have an opportunity, an ambitious idea, or a complex technical problem? I’d be glad to discuss how we can build it together.
                </p>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "16px" }}>
                  <a href="#contact" className="btn btn-primary">
                    Start a conversation <Icon name="arrow" />
                  </a>
                  <a
                    href="/resume.pdf"
                    download="Sovan_Barik_Resume.pdf"
                    className="btn btn-secondary"
                    style={{ color: "#f8fafc", borderColor: "rgba(255,255,255,.2)" }}
                  >
                    Download CV <Icon name="arrow" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 05: Contact */}
        <section id="contact" className="section contact">
          <div className="container">
            <div className="contact-grid">
              <div className="reveal">
                <div className="section-kicker">05 / Contact</div>
                <h2>
                  Have an interesting<br />
                  project in mind?
                </h2>
                <p className="contact-lead">
                  Let’s connect and build something meaningful. I’m open to full-time roles, contracts, and conversations about thoughtful technology.
                </p>
                <div className="contact-placeholder">
                  <div className="contact-icon">
                    <Icon name="mail" />
                  </div>
                  <div>
                    <small>DIRECT EMAIL · GURGAON, INDIA</small>
                    <strong style={{ userSelect: "all" }}>sovanbarik07@gmail.com</strong>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn btn-secondary"
                    style={{ padding: "6px 12px", minHeight: "auto", fontSize: "11px", marginLeft: "auto" }}
                  >
                    {copiedEmail ? <Icon name="check" size={14} /> : <Icon name="copy" size={14} />}
                    {copiedEmail ? "Copied" : "Copy"}
                  </button>
                </div>
                <div style={{ marginTop: "12px", display: "flex", gap: "16px", flexWrap: "wrap", fontSize: "13px", color: "var(--text-secondary)" }}>
                  <span>📍 Gurgaon, Haryana, India</span>
                  <span>📞 +91 96410 56162</span>
                </div>
                <div className="social-buttons" style={{ marginTop: "16px" }}>
                  <a
                    href="https://github.com/sovan2006"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ textDecoration: "none" }}
                  >
                    <Icon name="github" /> GitHub
                  </a>
                  <a
                    href="https://linkedin.com/in/sovan-barik-711bba326"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ textDecoration: "none" }}
                  >
                    <Icon name="linkedin" /> LinkedIn
                  </a>
                  <a
                    href="https://kaggle.com/sovanbarik"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ textDecoration: "none" }}
                  >
                    <Icon name="layers" /> Kaggle
                  </a>
                </div>
              </div>

              {/* Functional Contact Form */}
              <form className="contact-form reveal" onSubmit={submitForm}>
                <div className="form-note">
                  <Icon name="spark" size={16} /> Messages are transmitted securely to Sovan&apos;s direct inbox.
                </div>

                {/* Honeypot spam field (hidden from visual flow) */}
                <input
                  type="text"
                  name="honeypot"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="form-row">
                  <label>
                    Name
                    <input required name="name" placeholder="Your name" />
                  </label>
                  <label>
                    Email
                    <input required type="email" name="email" placeholder="you@company.com" />
                  </label>
                </div>
                <label>
                  Subject
                  <input required name="subject" placeholder="Opportunity or technical project" />
                </label>
                <label>
                  Message
                  <textarea
                    required
                    name="message"
                    rows={5}
                    placeholder="Tell me a little about what you have in mind..."
                  />
                </label>

                <button
                  className="btn btn-primary submit-btn"
                  type="submit"
                  disabled={formState === "submitting"}
                >
                  {formState === "submitting" ? "Transmitting..." : "Send Message"}{" "}
                  <Icon name="arrow" />
                </button>

                {formState === "success" && (
                  <div className="form-success" role="status">
                    <Icon name="check" /> {formMessage}
                  </div>
                )}
                {formState === "error" && (
                  <div
                    style={{
                      color: "#b91c1c",
                      background: "#fef2f2",
                      border: "1px solid #fecaca",
                      padding: "10px 14px",
                      borderRadius: "8px",
                      fontSize: "13px",
                      marginTop: "12px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px"
                    }}
                    role="alert"
                  >
                    <Icon name="x" size={16} /> {formMessage}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="container footer-row">
          <a className="brand" href="#home">
            <span>S</span>SOVAN<span className="brand-dot">.</span>
          </a>
          <p>Designed and built with curiosity. © {new Date().getFullYear()} Sovan Barik.</p>
          <a href="#home" className="back-top">
            Back to top <span>↑</span>
          </a>
        </div>
      </footer>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={() => setSelectedProject(null)}
        >
          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              <Icon name="x" />
            </button>
            <div className={`modal-hero ${selectedProject.tone}`} style={{ position: "relative", overflow: "hidden" }}>
              {selectedProject.imageUrl ? (
                <div style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                  <Image
                    src={selectedProject.imageUrl}
                    alt={selectedProject.imageAlt || `${selectedProject.title} project illustration`}
                    fill
                    priority
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,18,32,0.88) 0%, rgba(11,18,32,0.2) 60%, rgba(11,18,32,0.4) 100%)" }} />
                </div>
              ) : (
                <Icon name={selectedProject.icon} size={76} />
              )}
              <span style={{ position: "relative", zIndex: 2 }}>{selectedProject.category}</span>
            </div>
            <div className="modal-content">
              <div className="section-kicker">PROJECT OVERVIEW</div>
              <h2 id="modal-title">{selectedProject.title}</h2>

              {/* Metrics if present */}
              {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                    gap: "10px",
                    margin: "16px 0",
                    padding: "12px",
                    background: "rgba(100,116,139,.08)",
                    borderRadius: "10px"
                  }}
                >
                  {selectedProject.metrics.map((m, idx) => (
                    <div key={idx} style={{ textAlign: "center" }}>
                      <div style={{ fontWeight: "700", color: "#0b1220", fontSize: "16px" }}>{m.value}</div>
                      <div style={{ fontSize: "11px", color: "#64748b" }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="modal-columns">
                <div>
                  <h4>The problem</h4>
                  <p>{selectedProject.problem}</p>
                </div>
                <div>
                  <h4>The approach</h4>
                  <p>{selectedProject.solution}</p>
                </div>
              </div>

              <h4>Architecture pipeline</h4>
              <div
                style={{
                  background: "#f1f5f9",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontFamily: "monospace",
                  color: "#334155",
                  marginBottom: "16px",
                  border: "1px solid #e2e8f0"
                }}
              >
                {selectedProject.architecture}
              </div>

              <h4>Key capabilities</h4>
              <ul className="feature-list">
                {selectedProject.features.map((feature) => (
                  <li key={feature}>
                    <Icon name="check" size={16} />
                    {feature}
                  </li>
                ))}
              </ul>

              <h4>Technology</h4>
              <div className="tag-list">
                {selectedProject.stack.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              {/* Action Buttons */}
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginTop: "20px",
                  paddingTop: "16px",
                  borderTop: "1px solid #e2e8f0",
                  flexWrap: "wrap"
                }}
              >
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ textDecoration: "none" }}
                >
                  <Icon name="github" size={16} /> Source Repository
                </a>
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ textDecoration: "none" }}
                  >
                    <Icon name="external" size={16} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
