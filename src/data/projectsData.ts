import { Project } from "@/types/portfolio";

export const projectsData: Project[] = [
  {
    id: "plant-disease-detection",
    title: "AI-Powered Plant Disease Detection",
    tagline: "EfficientNetB0 deep vision model diagnosing 38 crop disease classes with 95.7% accuracy",
    description:
      "Engineered and deployed a real-time plant disease detection web application using transfer learning (EfficientNetB0), trained on the PlantVillage dataset (54,305+ images across 38 classes) with a live Flask interface on Railway.",
    problem:
      "Crop yield losses worldwide are exacerbated by late or erroneous plant disease detection, where farmers lack access to instantaneous, laboratory-grade pathology diagnostics.",
    solution:
      "Engineered an EfficientNetB0 transfer learning architecture trained on 54,305+ images, achieving 95.7% classification accuracy with real-time confidence scores and treatment advisories.",
    architecture:
      "PlantVillage (54,305+ images) -> Data Augmentation Pipeline -> EfficientNetB0 Feature Extractor -> Softmax Multi-Class Classifier -> Flask Backend -> Railway Cloud Deployment",
    keyFeatures: [
      "95.7% classification accuracy across 38 distinct plant disease classes and healthy leaves",
      "Confidence-scored predictions with top-3 pathology breakdowns",
      "Interactive, responsive Flask web application for instantaneous leaf image uploads",
      "Live cloud deployment on Railway with sub-second inference latency"
    ],
    category: "computer-vision",
    tags: ["Python", "PyTorch", "EfficientNetB0", "Transfer Learning", "Flask", "Railway", "Computer Vision"],
    metrics: [
      { label: "Accuracy", value: "95.7%" },
      { label: "Dataset Size", value: "54,305+ Images" },
      { label: "Classes", value: "38 Pathologies" }
    ],
    githubUrl: "https://github.com/sovan2006/plant-disease-detection",
    liveDemoUrl: "https://plant-disease-detection.up.railway.app",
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
      "Standard LLMs produce hallucinations on technical documents, lack real-time context retrieval, and cannot provide verified source attribution for enterprise compliance.",
    solution:
      "Implemented a hybrid RAG pipeline uniting dense semantic vector search with BM25 keyword matching via Reciprocal Rank Fusion (RRF), recursive text chunking, and multi-LLM orchestration.",
    architecture:
      "PDF Upload -> Recursive Character Text Splitter -> Vector Embeddings -> ChromaDB & FAISS -> Reciprocal Rank Fusion (Dense + BM25) -> Groq / OpenAI / Gemini Backends -> Streamlit UI",
    keyFeatures: [
      "Reciprocal Rank Fusion (RRF) combining dense semantic search and BM25 sparse retrieval",
      "Multi-LLM backend flexibility supporting Groq (ultra-low latency), OpenAI, and Google Gemini",
      "Recursive text chunking with persistent vector storage across ChromaDB and FAISS",
      "Strict source citation and grounded answers minimizing generative hallucinations"
    ],
    category: "nlp-rag",
    tags: ["LangChain", "Streamlit", "ChromaDB", "FAISS", "Groq", "OpenAI", "Gemini", "RAG"],
    metrics: [
      { label: "Search Strategy", value: "Hybrid (Dense + BM25)" },
      { label: "Fusion", value: "RRF Algorithm" },
      { label: "Vector Engines", value: "ChromaDB + FAISS" }
    ],
    githubUrl: "https://github.com/sovan2006/ai-knowledge-assistant-rag",
    liveDemoUrl: "https://rag-knowledge-assistant.streamlit.app",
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
      "Distinguishing underwater explosive mines from natural rock structures is a critical maritime security problem requiring high sensitivity and low false-alarm rates on subtle sensor frequencies.",
    solution:
      "Engineered an end-to-end classification pipeline performing rigorous feature correlation analysis, sensor signal preprocessing, and regularized Logistic Regression with confusion matrix validation.",
    architecture:
      "60-Frequency SONAR Chirp Dataset -> Correlation Matrix Analysis -> Feature Normalization -> Logistic Regression Estimator -> Confusion Matrix & Precision-Recall Validation",
    keyFeatures: [
      "High classification accuracy on underwater sonar frequency spectrum data",
      "Correlation matrix analysis identifying key discriminant acoustic frequency bands",
      "Quantitative model evaluation using Confusion Matrix, Accuracy, and Precision/Recall curves",
      "Clean, modular Python script and interactive evaluation notebook"
    ],
    category: "ai-ml",
    tags: ["Python", "Scikit-Learn", "Logistic Regression", "NumPy", "Pandas", "Signal Analysis"],
    metrics: [
      { label: "Frequency Bands", value: "60 Inputs" },
      { label: "Model", value: "Logistic Regression" },
      { label: "Validation", value: "Confusion Matrix" }
    ],
    githubUrl: "https://github.com/sovan2006/sonar-rock-vs-mine-prediction",
    liveDemoUrl: "https://github.com/sovan2006/sonar-rock-vs-mine-prediction",
    featured: true,
    imageUrl: "/assets/projects/sonar-rock-vs-mine-prediction.jpg",
    imageAlt: "SONAR Rock vs. Mine Prediction - Underwater acoustic chirp frequency scanning visualization"
  },
  {
    id: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    tagline: "Resilient fraud classification pipeline addressing severe class imbalance with SMOTE",
    description:
      "Built and deployed a fraud-classification pipeline (Pandas, NumPy, Scikit-learn), applying feature scaling and SMOTE to address severe class imbalance, benchmarked across multiple algorithms.",
    problem:
      "Fraudulent transactions constitute less than 0.2% of total volume, causing standard ML models to suffer from naive majority-class bias and miss critical financial anomalies.",
    solution:
      "Applied Synthetic Minority Over-sampling Technique (SMOTE) paired with robust feature scaling, evaluating multiple ML algorithms using Precision, Recall, F1-score, ROC-AUC, and Confusion Matrices.",
    architecture:
      "Imbalanced Credit Card Stream -> Robust Feature Scaling -> SMOTE Synthetic Resampling -> Multi-Algorithm Comparison -> Precision-Recall & ROC-AUC Optimization",
    keyFeatures: [
      "Synthetic Minority Over-sampling Technique (SMOTE) resolving extreme class skew",
      "Rigorous benchmarking across Logistic Regression, Random Forest, and Gradient Boosting",
      "Evaluation focused on Precision-Recall curves, F1-score, and ROC-AUC rather than naive accuracy",
      "Full automated data preprocessing and confusion matrix analysis"
    ],
    category: "ai-ml",
    tags: ["Python", "Scikit-Learn", "SMOTE", "Pandas", "NumPy", "Feature Scaling"],
    metrics: [
      { label: "Imbalance Fix", value: "SMOTE Oversampling" },
      { label: "Evaluation", value: "ROC-AUC & PR Curve" },
      { label: "Tooling", value: "Scikit-Learn + Pandas" }
    ],
    githubUrl: "https://github.com/sovan2006/credit-card-fraud-detection",
    liveDemoUrl: "https://github.com/sovan2006/credit-card-fraud-detection",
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
      "Automated agricultural monitoring requires reliable object detection under diverse field conditions, lighting variations, and occlusions.",
    solution:
      "Fine-tuned YOLO architectures on annotated agricultural datasets, benchmarking models with accuracy, precision, recall, and mAP metrics on Kaggle and Google Colab GPU runtimes.",
    architecture:
      "Curated Agricultural Images -> Data Annotation & Augmentation -> YOLO Deep Network -> GPU Training (Colab/Kaggle) -> mAP Validation & Model Weights Export",
    keyFeatures: [
      "YOLO architecture fine-tuning and hyperparameter optimization for agricultural objects",
      "Large-scale image dataset preprocessing, bounding-box annotation, and clean train/val splits",
      "GPU-accelerated experimentation pipeline on Kaggle and Google Colab",
      "Earned official Letter of Recommendation from Suvidha Foundation for top performance"
    ],
    category: "computer-vision",
    tags: ["Python", "PyTorch", "YOLO", "Computer Vision", "Google Colab", "Kaggle", "Data Annotation"],
    metrics: [
      { label: "Architecture", value: "YOLO Deep Vision" },
      { label: "Hardware", value: "GPU Accelerated" },
      { label: "Evaluation", value: "mAP / Precision / Recall" }
    ],
    githubUrl: "https://github.com/sovan2006/agricultural-yolo-detection",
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
      "Technical candidates lack realistic, low-pressure mock interview environments with instant, objective feedback on algorithmic depth, problem decomposition, and soft communication skills.",
    solution:
      "Engineered an interactive conversational pipeline using LLMs for dynamic question generation, STT audio capture, rubric-based automated grading, and actionable post-interview analytics dashboards.",
    architecture:
      "Next.js App Router frontend -> WebSocket audio/text streaming -> FastAPI backend -> LangChain LLM orchestration -> Whisper Speech-to-Text -> PostgreSQL scoring store",
    keyFeatures: [
      "Dynamic difficulty adaptation based on candidate skill level",
      "Real-time audio-to-text transcript analysis and voice pitch assessment",
      "Comprehensive performance breakdown with score radar charts and improvement tips",
      "Custom role tracks for AI/ML, Full-Stack, and System Design engineering"
    ],
    category: "nlp-rag",
    tags: ["Next.js", "FastAPI", "Python", "LangChain", "Whisper", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { label: "Evaluation Latency", value: "< 1.4s" },
      { label: "Question Domains", value: "15+" },
      { label: "Feedback Accuracy", value: "94%" }
    ],
    githubUrl: "https://github.com/sovan2006/ai-interview-platform",
    liveDemoUrl: "https://github.com/sovan2006/ai-interview-platform",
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
      "Commercial translation systems struggle with code-mixed vernacular Indian languages and fail to preserve cultural nuances and regional terminology.",
    solution:
      "Fine-tuned multilingual sequence-to-sequence transformers with custom transliteration decoders, deployed via lightweight ONNX runtime for low-latency inference.",
    architecture:
      "React/TypeScript frontend -> Python REST API -> Hugging Face Transformers / ONNX Runtime -> Redis caching layer -> IndicNLP tokenizers",
    keyFeatures: [
      "Translation across official Indian languages",
      "Phonetic script transliteration (Roman script to Devanagari, Bengali, etc.)",
      "Code-mixed colloquial text normalization",
      "Fast API inference pipeline"
    ],
    category: "nlp-rag",
    tags: ["PyTorch", "Hugging Face", "Transformers", "FastAPI", "React", "Python"],
    metrics: [
      { label: "Languages", value: "12+" },
      { label: "BLEU Score", value: "38.4" },
      { label: "Latency", value: "220ms" }
    ],
    githubUrl: "https://github.com/sovan2006/bharat-translate-ai",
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
      "Professionals and students struggle with information overload, needing concise summaries that capture key points without losing factual context.",
    solution:
      "Configured a hybrid pipeline offering both extractive key-sentence ranking and abstractive transformer summarization with configurable summary length.",
    architecture:
      "Web Client -> FastAPI Backend -> Hugging Face BART/T5 Pipelines -> Chunked Sliding Window Aggregator -> Export to Markdown/PDF",
    keyFeatures: [
      "Adjustable compression ratios (concise, balanced, detailed)",
      "Keyword and named entity extraction",
      "Bullet-point summary generation",
      "Clean REST API integration"
    ],
    category: "nlp-rag",
    tags: ["Python", "Hugging Face", "BART", "FastAPI", "Streamlit", "Transformers"],
    metrics: [
      { label: "ROUGE-1 F1", value: "44.2" },
      { label: "Max Input", value: "10,000 words" },
      { label: "Speed", value: "1.2s/page" }
    ],
    githubUrl: "https://github.com/sovan2006/ai-text-summarizer",
    featured: false,
    imageUrl: "/assets/projects/ai-text-summarizer.jpg",
    imageAlt: "AI Text Summarizer - Transformer document synthesis and key takeaway extraction"
  },
  {
    id: "loan-approval-prediction",
    title: "Loan Approval Prediction",
    tagline: "Explainable automated credit underwriting machine learning pipeline",
    description:
      "An automated loan risk assessment model predicting applicant default likelihood while ensuring demographic fairness and explainable decision trees.",
    problem:
      "Manual loan appraisal is slow and subjective, while opaque black-box models risk demographic bias and regulatory non-compliance.",
    solution:
      "Implemented a transparent ensemble classifier with Scikit-learn and LightGBM, augmented with feature importance analysis explaining every approval or decline.",
    architecture:
      "Applicant Financial Demographics -> Missing Value Imputation -> Categorical Encoding -> Machine Learning Estimator -> Decision Explainer",
    keyFeatures: [
      "Fairness metric auditing across applicant subgroups",
      "Instant loan risk tiering (Approved, Manual Review, High Risk)",
      "Interactive applicant credit simulator",
      "Comprehensive precision, recall, and ROC-AUC benchmarking"
    ],
    category: "ai-ml",
    tags: ["Python", "Scikit-Learn", "LightGBM", "Pandas", "Streamlit"],
    metrics: [
      { label: "Model Accuracy", value: "86.7%" },
      { label: "F1 Score", value: "0.84" },
      { label: "Inference Time", value: "< 5ms" }
    ],
    githubUrl: "https://github.com/sovan2006/loan-approval-prediction",
    featured: false,
    imageUrl: "/assets/projects/loan-approval-prediction.jpg",
    imageAlt: "Loan Approval Prediction - Explainable credit underwriting dashboard with SHAP decision support"
  }
];
