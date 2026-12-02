import { Project } from "@/types/portfolio";

export const projectsData: Project[] = [
  {
    id: "plant-disease-detection",
    title: "AI-Powered Plant Disease Detection",
    tagline: "EfficientNetB0 deep vision model diagnosing 38 crop disease classes with 95.7% accuracy",
    description:
      "Engineered and deployed a real-time plant disease detection web application using transfer learning (EfficientNetB0), trained on the PlantVillage dataset (54,305+ images across 38 classes) with a Flask inference interface.",
    problem:
      "Early crop disease diagnosis is critical to prevent widespread agricultural harvest loss, yet expert pathology labs are inaccessible to most farmers.",
    solution:
      "An EfficientNetB0 transfer learning architecture trained on 54,305+ PlantVillage leaf images across 38 classes, delivering 95.7% accuracy with confidence-scored predictions.",
    architecture:
      "PlantVillage (54,305+ images) -> Data Augmentation Pipeline -> EfficientNetB0 Feature Extractor -> Softmax Multi-Class Classifier -> Flask Backend",
    keyFeatures: [
      "95.7% classification accuracy across 38 distinct crop condition classes",
      "Trained on the PlantVillage dataset (54,305+ images, 38 classes)",
      "Instant confidence-scored predictions with top pathology breakdowns",
      "Interactive Flask backend web interface for real-time leaf uploads"
    ],
    category: "computer-vision",
    displayCategory: "Computer Vision",
    icon: "brain",
    tone: "green",
    tags: ["Python", "PyTorch", "EfficientNetB0", "Transfer Learning", "Flask", "Computer Vision"],
    metrics: [
      { label: "Accuracy", value: "95.7%" },
      { label: "Dataset Size", value: "54,305+ Images" },
      { label: "Classes", value: "38 Pathologies" }
    ],
    githubUrl: "https://github.com/sovan2006/plant-disease-detection-cnn-transfer-learning",
    featured: true,
    imageUrl: "/assets/projects/plant-disease-detection.jpg",
    imageAlt: "AI-Powered Plant Disease Detection - 3D leaf pathology scanning interface with confidence score HUD"
  },
  {
    id: "ai-knowledge-assistant-rag",
    title: "AI Knowledge Assistant (RAG)",
    tagline: "Enterprise document RAG assistant with Reciprocal Rank Fusion & multi-LLM support",
    description:
      "Built a Retrieval-Augmented Generation chatbot (LangChain, Streamlit) that lets users upload PDFs and ask natural-language questions, combining dense semantic search with BM25 via Reciprocal Rank Fusion to eliminate hallucinations.",
    problem:
      "Standard LLMs hallucinate when asked specific questions about technical documents and cannot provide verified source citations.",
    solution:
      "Implemented a hybrid RAG pipeline uniting dense semantic vector search with BM25 keyword matching via Reciprocal Rank Fusion (RRF), recursive text chunking, and multi-LLM orchestration.",
    architecture:
      "PDF Upload -> Recursive Character Text Splitter -> Vector Embeddings -> ChromaDB & FAISS -> Reciprocal Rank Fusion (Dense + BM25) -> Groq / OpenAI / Gemini Backends -> Streamlit UI",
    keyFeatures: [
      "Reciprocal Rank Fusion (RRF) combining dense semantic search and BM25 sparse retrieval",
      "Multi-LLM backend flexibility supporting Groq (ultra-low latency), OpenAI, and Google Gemini",
      "Recursive text chunking with persistent vector storage across ChromaDB and FAISS",
      "Source-attributed answers with strict ground-truth document citations"
    ],
    category: "nlp-rag",
    displayCategory: "Generative AI",
    icon: "spark",
    tone: "cyan",
    tags: ["LangChain", "Streamlit", "ChromaDB", "FAISS", "Groq / OpenAI / Gemini", "RAG"],
    metrics: [
      { label: "Search Strategy", value: "Hybrid (Dense + BM25)" },
      { label: "Fusion", value: "RRF Algorithm" },
      { label: "Vector Engines", value: "ChromaDB + FAISS" }
    ],
    githubUrl: "https://github.com/sovan2006/AI-PDF-Chatbot",
    featured: true,
    imageUrl: "/assets/projects/ai-knowledge-assistant-rag.jpg",
    imageAlt: "AI Knowledge Assistant (RAG) - 3D holographic document intelligence and vector retrieval graph"
  },
  {
    id: "sonar-rock-vs-mine-prediction",
    title: "SONAR: Rock vs. Mine Prediction",
    tagline: "Underwater acoustic signal classification distinguishing naval mines from rock formations",
    description:
      "Developed and deployed a Logistic Regression classification model to distinguish underwater rocks from metallic naval mines using 60-band SONAR return signal data.",
    problem:
      "Distinguishing underwater explosive mines from natural rock structures is a critical maritime security challenge with subtle acoustic sensor signatures.",
    solution:
      "Engineered an end-to-end classification pipeline performing rigorous feature correlation analysis, sensor signal preprocessing, and regularized Logistic Regression with confusion matrix validation.",
    architecture:
      "60-Band SONAR Acoustic Signals -> Correlation Analysis -> Feature Preprocessing -> Logistic Regression -> Confusion Matrix & Precision-Recall",
    keyFeatures: [
      "60-band acoustic frequency signal analysis and preprocessing",
      "Correlation matrix exploration isolating discriminant acoustic frequencies",
      "Logistic Regression classification model validated for high sensitivity",
      "Rigorous evaluation via confusion matrix and precision-recall metrics"
    ],
    category: "ai-ml",
    displayCategory: "Machine Learning",
    icon: "layers",
    tone: "magenta",
    tags: ["Python", "Scikit-Learn", "Logistic Regression", "NumPy", "Pandas"],
    metrics: [
      { label: "Frequency Bands", value: "60 Inputs" },
      { label: "Model", value: "Logistic Regression" },
      { label: "Validation", value: "Confusion Matrix" }
    ],
    githubUrl: "https://github.com/sovan2006/SONAR-Rock-vs-Mine-Prediction",
    featured: true,
    imageUrl: "/assets/projects/sonar-rock-vs-mine-prediction.jpg",
    imageAlt: "SONAR: Rock vs. Mine Prediction - Underwater acoustic chirp frequency scanning visualization"
  },
  {
    id: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    tagline: "Resilient fraud classification pipeline addressing severe class imbalance with SMOTE",
    description:
      "Built and deployed a fraud-classification pipeline (Pandas, NumPy, Scikit-learn), applying feature scaling and SMOTE to address severe class imbalance, benchmarked across multiple algorithms.",
    problem:
      "Financial fraud represents an extreme class imbalance (<0.2%), where conventional models default to the majority class and miss fraudulent activity.",
    solution:
      "Applied Synthetic Minority Over-sampling Technique (SMOTE) paired with robust feature scaling, evaluating multiple ML algorithms using Precision, Recall, F1-score, ROC-AUC, and Confusion Matrices.",
    architecture:
      "Imbalanced Credit Card Stream -> Feature Scaling -> SMOTE Resampling -> Multi-Algorithm Classification -> Precision-Recall & ROC-AUC Validation",
    keyFeatures: [
      "Synthetic Minority Over-sampling Technique (SMOTE) resolving severe class imbalance",
      "Multi-algorithm comparison across Scikit-learn classifiers",
      "Evaluation focused on Precision, Recall, F1-score, ROC-AUC, and Confusion Matrix",
      "Automated feature scaling and anomaly preprocessing pipeline"
    ],
    category: "ai-ml",
    displayCategory: "Machine Learning",
    icon: "database",
    tone: "blue",
    tags: ["Python", "Scikit-Learn", "SMOTE", "Pandas", "NumPy"],
    metrics: [
      { label: "Imbalance Fix", value: "SMOTE Oversampling" },
      { label: "Evaluation", value: "ROC-AUC & PR Curve" },
      { label: "Tooling", value: "Scikit-Learn + Pandas" }
    ],
    githubUrl: "https://github.com/sovan2006/Credit_card_Fraud_Detection",
    featured: true,
    imageUrl: "/assets/projects/credit-card-fraud-detection.jpg",
    imageAlt: "Credit Card Fraud Detection - 3D digital transaction ledger anomaly detection pulse"
  },
  {
    id: "yolo-agricultural-detection",
    title: "Agricultural YOLO Vision Pipeline",
    tagline: "Deep object detection models for agricultural field datasets with PyTorch & YOLO",
    description:
      "Trained and validated YOLO-based deep learning models for object detection on agricultural image datasets using Python and PyTorch, developed during ML internship at Suvidha Foundation.",
    problem:
      "Precision agriculture demands automated object detection robust against varying field lighting, foliage density, and camera orientations.",
    solution:
      "Fine-tuned YOLO architectures on annotated agricultural datasets, benchmarking models with accuracy, precision, recall, and mAP metrics on Kaggle and Google Colab GPU runtimes.",
    architecture:
      "Curated Agricultural Images -> Data Annotation & Augmentation -> YOLO Deep Vision Network -> GPU Training (Colab/Kaggle) -> mAP Validation",
    keyFeatures: [
      "YOLO architecture fine-tuning and hyperparameter optimization for agricultural objects",
      "Large-scale image dataset preprocessing, bounding-box annotation, and clean train/val splits",
      "GPU-accelerated experimentation pipeline on Kaggle and Google Colab",
      "Recognized with official Letter of Recommendation from Suvidha Foundation"
    ],
    category: "computer-vision",
    displayCategory: "Computer Vision",
    icon: "code",
    tone: "violet",
    tags: ["Python", "PyTorch", "YOLO", "Computer Vision", "Google Colab", "Kaggle"],
    metrics: [
      { label: "Model Family", value: "YOLO Deep Vision" },
      { label: "Training", value: "Kaggle / Colab GPU" },
      { label: "Evaluation", value: "mAP / Precision / Recall" }
    ],
    githubUrl: "https://github.com/sovan2006/Deep-Learning",
    featured: true,
    imageUrl: "/assets/projects/yolo-agricultural-detection.jpg",
    imageAlt: "Agricultural YOLO Vision Pipeline - Real-time robotic crop detection with bounding boxes"
  },
  {
    id: "ai-interview-platform",
    title: "AI Interview Platform",
    tagline: "Autonomous mock interview system with real-time feedback & behavioral scoring",
    description:
      "An intelligent end-to-end interview simulation platform powered by Large Language Models and speech processing. Evaluates candidate responses for technical accuracy, communication clarity, and sentiment.",
    problem:
      "Technical interview preparation often lacks timely, structured, and objective performance feedback.",
    solution:
      "Engineered an interactive conversational pipeline using LLMs for dynamic question generation, speech-to-text capture, rubric-based automated grading, and actionable post-interview analytics.",
    architecture:
      "Next.js App Router -> WebSocket Audio -> FastAPI Backend -> LangChain LLM Orchestration -> Whisper Speech-to-Text -> PostgreSQL Store",
    keyFeatures: [
      "Dynamic difficulty adaptation based on candidate performance",
      "Real-time audio transcription and voice clarity assessment",
      "Rubric-based technical and behavioral scoring analytics",
      "Tailored question tracks for AI/ML, Full-Stack, and Systems"
    ],
    category: "full-stack",
    displayCategory: "Full Stack AI",
    icon: "spark",
    tone: "violet",
    tags: ["React", "FastAPI", "Python", "Whisper", "LangChain"],
    metrics: [
      { label: "Stack", value: "Next.js + FastAPI" },
      { label: "Speech", value: "Whisper STT" },
      { label: "Grading", value: "LLM Rubric" }
    ],
    githubUrl: "https://github.com/sovan2006/FastAPI",
    featured: false,
    imageUrl: "/assets/projects/ai-interview-platform.jpg",
    imageAlt: "AI Interview Platform - Intelligent virtual mock interview studio with real-time waveform scoring"
  },
  {
    id: "bharat-translate-ai",
    title: "BharatTranslate-AI",
    tagline: "Multilingual Indian language translation & transliteration engine with dialect support",
    description:
      "An open-access neural translation and transliteration system customized for Indic languages, handling code-mixed text and colloquial phrasing.",
    problem:
      "Language barriers and colloquial code-mixing limit access to digital services across diverse Indian linguistic regions.",
    solution:
      "Fine-tuned multilingual sequence-to-sequence transformers with custom transliteration decoders, deployed via lightweight runtime for responsive translation.",
    architecture:
      "React Frontend -> Python REST API -> Hugging Face Transformers -> ONNX Runtime -> IndicNLP Tokenizer",
    keyFeatures: [
      "Translation across multiple official Indian languages",
      "Phonetic script transliteration (Roman script to Devanagari, Bengali, Tamil, etc.)",
      "Code-mixed colloquial text normalization",
      "Clean FastAPI inference pipeline"
    ],
    category: "nlp-rag",
    displayCategory: "Generative AI",
    icon: "layers",
    tone: "blue",
    tags: ["Python", "PyTorch", "Transformers", "FastAPI", "React"],
    metrics: [
      { label: "Scripts", value: "Indic Multilingual" },
      { label: "Runtime", value: "ONNX / FastAPI" },
      { label: "Pipeline", value: "Seq2Seq NLP" }
    ],
    githubUrl: "https://github.com/sovan2006/Machine-Learning",
    featured: false,
    imageUrl: "/assets/projects/bharat-translate-ai.jpg",
    imageAlt: "BharatTranslate-AI - Multilingual Indic neural translation interface with script typography"
  },
  {
    id: "ai-text-summarizer",
    title: "AI Text Summarizer",
    tagline: "Transformer-based abstractive & extractive summarization engine",
    description:
      "A fast document summarization web application leveraging BART and T5 transformer models to condense lengthy articles, academic papers, and notes into key takeaways.",
    problem:
      "Professionals and researchers face information overload when digesting lengthy whitepapers and technical reports.",
    solution:
      "Configured a hybrid pipeline offering both extractive key-sentence ranking and abstractive transformer summarization with configurable summary length.",
    architecture:
      "Web Client -> FastAPI Backend -> Hugging Face BART/T5 Pipelines -> Chunked Sliding Window Aggregator -> Structured Summary Output",
    keyFeatures: [
      "Configurable compression ratios (concise, balanced, detailed)",
      "Automatic key takeaways and entity extraction",
      "Structured bullet-point summary generation",
      "Clean FastAPI REST API integration"
    ],
    category: "nlp-rag",
    displayCategory: "Generative AI",
    icon: "spark",
    tone: "violet",
    tags: ["Python", "Hugging Face", "BART", "FastAPI", "Transformers"],
    metrics: [
      { label: "Models", value: "BART / T5" },
      { label: "API", value: "FastAPI REST" },
      { label: "Mode", value: "Abstractive + Extractive" }
    ],
    githubUrl: "https://github.com/sovan2006/text-summarizer-fastapi",
    featured: false,
    imageUrl: "/assets/projects/ai-text-summarizer.jpg",
    imageAlt: "AI Text Summarizer - Transformer document synthesis and key takeaway extraction"
  },
  {
    id: "loan-approval-prediction",
    title: "Loan Approval Prediction",
    tagline: "Explainable automated credit underwriting machine learning pipeline",
    description:
      "An automated loan risk assessment model predicting applicant default likelihood while ensuring demographic fairness and explainable decision support.",
    problem:
      "Manual loan appraisal is slow and subjective, while opaque black-box models risk demographic bias and regulatory non-compliance.",
    solution:
      "Implemented a transparent ensemble classifier with Scikit-learn and LightGBM, augmented with SHAP feature importance analysis explaining credit risk factors.",
    architecture:
      "Applicant Financial Demographics -> Missing Value Imputation -> Categorical Encoding -> Machine Learning Estimator -> SHAP Decision Explainer",
    keyFeatures: [
      "Decision-support risk tiering (Approved, Manual Review, High Risk)",
      "Feature importance analysis clarifying underwriting factors",
      "Interactive applicant profile evaluation pipeline",
      "Precision, recall, and ROC-AUC benchmarking"
    ],
    category: "ai-ml",
    displayCategory: "Machine Learning",
    icon: "database",
    tone: "cyan",
    tags: ["Python", "Scikit-Learn", "LightGBM", "SHAP", "Pandas"],
    metrics: [
      { label: "Explainability", value: "SHAP Analysis" },
      { label: "Framework", value: "Scikit-Learn" },
      { label: "Domain", value: "Credit Risk ML" }
    ],
    githubUrl: "https://github.com/sovan2006/Loan-Approval-Prediction",
    featured: false,
    imageUrl: "/assets/projects/loan-approval-prediction.jpg",
    imageAlt: "Loan Approval Prediction - Explainable credit underwriting dashboard with SHAP decision support"
  }
];
