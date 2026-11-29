import fitz

def generate_pdf():
    html_content = """
    <!DOCTYPE html>
    <html>
    <head>
    <style>
      body {
        font-family: Helvetica, Arial, sans-serif;
        color: #1e293b;
        margin: 0;
        padding: 0;
        font-size: 8.3pt;
        line-height: 1.25;
      }
      .header {
        text-align: center;
        border-bottom: 2px solid #0284c7;
        padding-bottom: 4px;
        margin-bottom: 6px;
      }
      h1 {
        font-size: 17pt;
        font-weight: bold;
        color: #0f172a;
        margin: 0 0 2px 0;
        letter-spacing: 1.5px;
      }
      .contact-line {
        font-size: 8.2pt;
        color: #475569;
        margin: 1px 0;
      }
      .contact-line a {
        color: #0284c7;
        text-decoration: none;
      }
      .section-title {
        font-size: 9.5pt;
        font-weight: bold;
        color: #0369a1;
        text-transform: uppercase;
        letter-spacing: 0.8px;
        border-bottom: 1px solid #cbd5e1;
        padding-bottom: 1px;
        margin-top: 5px;
        margin-bottom: 3px;
      }
      .summary-text {
        color: #334155;
        text-align: justify;
        margin-bottom: 4px;
      }
      .skill-category {
        margin-bottom: 1.5px;
      }
      .skill-label {
        font-weight: bold;
        color: #0f172a;
      }
      .job-header {
        display: flex;
        justify-content: space-between;
        margin-top: 3px;
        margin-bottom: 1px;
      }
      .job-title {
        font-weight: bold;
        color: #0f172a;
      }
      .job-date {
        color: #0284c7;
        font-weight: bold;
        float: right;
      }
      ul {
        margin: 1px 0 3px 13px;
        padding: 0;
      }
      li {
        margin-bottom: 1.5px;
        color: #334155;
      }
      .project-item {
        margin-bottom: 2px;
      }
      .project-name {
        font-weight: bold;
        color: #0f172a;
      }
      .edu-item {
        margin-bottom: 2px;
      }
    </style>
    </head>
    <body>
      <div class="header">
        <h1>SOVAN BARIK</h1>
        <div class="contact-line">
          Gurgaon, Haryana, India &nbsp;|&nbsp; 
          <a href="mailto:sovanbarik07@gmail.com">sovanbarik07@gmail.com</a> &nbsp;|&nbsp; 
          +91 96410 56162
        </div>
        <div class="contact-line">
          <a href="https://linkedin.com/in/sovan-barik-711bba326">linkedin.com/in/sovan-barik-711bba326</a> &nbsp;|&nbsp; 
          <a href="https://github.com/sovan2006">github.com/sovan2006</a> &nbsp;|&nbsp; 
          <a href="https://kaggle.com/sovanbarik">kaggle.com/sovanbarik</a>
        </div>
      </div>

      <div class="section-title">Summary</div>
      <div class="summary-text">
        Computer Science undergraduate specializing in Machine Learning and Deep Learning, with hands-on experience building and deploying end-to-end AI systems (CNNs, LSTMs, Transformers, NLP/LLM pipelines) using Python, PyTorch, and TensorFlow. Practiced across the full ML lifecycle: data collection, preprocessing, GPU-based model training, quantitative evaluation, and production deployment. Strong foundation in data structures, algorithms, and prompt engineering / RAG for LLM applications.
      </div>

      <div class="section-title">Technical Skills</div>
      <div class="skill-category"><span class="skill-label">Languages:</span> Python</div>
      <div class="skill-category"><span class="skill-label">ML / DL / GenAI:</span> Machine Learning, Deep Learning, Generative AI, CNNs, RNNs, LSTM, Transformers, NLP, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Computer Vision, Feature Engineering, Model Evaluation, Hyperparameter Tuning, Prompt Engineering</div>
      <div class="skill-category"><span class="skill-label">Frameworks &amp; Libraries:</span> PyTorch, TensorFlow, Keras, Scikit-learn, Hugging Face, LangChain, NumPy, Pandas</div>
      <div class="skill-category"><span class="skill-label">Tools &amp; Platforms:</span> Flask, FastAPI, Git, GitHub, Docker, Google Colab (GPU), Kaggle, Jupyter Notebook</div>
      <div class="skill-category"><span class="skill-label">Core CS &amp; Data Science:</span> Data Structures &amp; Algorithms (DSA, 150+ solved), OOP, Data Analysis, Annotation, Preprocessing, Statistics</div>

      <div class="section-title">Experience</div>
      <div class="job-header">
        <span class="job-title">Machine Learning Intern – Suvidha Foundation</span>
        <span class="job-date">Feb 2026 – Apr 2026</span>
      </div>
      <div style="font-style: italic; color: #64748b; margin-bottom: 2px;">Machine Learning / Computer Vision</div>
      <ul>
        <li>Trained and validated YOLO-based deep learning models for object detection on agricultural image datasets using Python and PyTorch, improving detection quality through iterative architecture and hyperparameter tuning.</li>
        <li>Preprocessed and annotated large-scale image datasets to build clean, well-labeled training and validation splits.</li>
        <li>Ran GPU-accelerated experimentation on Kaggle and Google Colab, benchmarking models with accuracy, precision, recall, and mAP metrics.</li>
        <li>Recognized as a top performer and awarded an official Letter of Recommendation for strategic thinking and consistent delivery.</li>
      </ul>

      <div class="section-title">Projects</div>
      <div class="project-item">
        <span class="project-name">AI-Powered Plant Disease Detection</span> &nbsp;|&nbsp; <i>Python, PyTorch, EfficientNetB0, Flask, Railway</i>
        <ul>
          <li>Engineered and deployed a real-time plant disease detection web app using transfer learning (EfficientNetB0), training on the PlantVillage dataset (54,305+ images, 38 classes) to achieve 95.7% classification accuracy.</li>
          <li>Built a Flask backend with an interactive web interface delivering confidence-scored predictions, deployed live on Railway.</li>
        </ul>
      </div>

      <div class="project-item">
        <span class="project-name">AI Knowledge Assistant (RAG)</span> &nbsp;|&nbsp; <i>LangChain, Streamlit, ChromaDB, FAISS, Groq, Gemini</i>
        <ul>
          <li>Built a Retrieval-Augmented Generation chatbot that lets users upload PDFs and ask natural-language questions, combining dense semantic search with BM25 via Reciprocal Rank Fusion (RRF) to eliminate hallucinations.</li>
          <li>Implemented recursive text chunking, persistent vector storage (ChromaDB/FAISS), and source-attributed answers.</li>
        </ul>
      </div>

      <div class="project-item">
        <span class="project-name">SONAR: Rock vs. Mine Prediction</span> &nbsp;|&nbsp; <i>Python, Scikit-learn, Logistic Regression, NumPy, Pandas</i>
        <ul>
          <li>Developed and deployed a Logistic Regression classification model to distinguish rocks from mines using 60-band SONAR return signal data, with correlation matrix analysis and confusion matrix validation.</li>
        </ul>
      </div>

      <div class="project-item">
        <span class="project-name">Credit Card Fraud Detection</span> &nbsp;|&nbsp; <i>Python, Scikit-learn, SMOTE, Pandas, Imbalanced Learning</i>
        <ul>
          <li>Built and deployed a fraud-classification pipeline applying feature scaling and SMOTE to resolve severe class imbalance, benchmarked with Precision, Recall, F1-score, ROC-AUC, and Confusion Matrix.</li>
        </ul>
      </div>

      <div class="section-title">Education</div>
      <div class="edu-item">
        <span class="job-title">Maharshi Dayanand University, Rohtak, Haryana</span>
        <span class="job-date">2024 – 2028</span><br />
        B.Tech, Computer Science &amp; Engineering – CGPA: 7.00 / 10.00
      </div>
      <div class="edu-item" style="margin-top: 3px;">
        <span class="job-title">Barachira P. B. High School</span>
        <span class="job-date">2022 – 2024</span><br />
        Senior Secondary (XII), WBCHSE, Science – 82.40% &nbsp;|&nbsp; Secondary (X), WBBSE – 89.00%
      </div>

      <div class="section-title">Certifications</div>
      <div style="color: #334155;">
        • Data Science and Machine Learning, Coursera (2025)<br />
        • Prompt Engineering, St Andrew's Institute of Technology and Management (2025)<br />
        • Python Programming (3x Certifications), Codetantra (2025)<br />
        • AI / Machine Learning Specialization, APNA College (2026)
      </div>

      <div class="section-title">Leadership &amp; Achievements</div>
      <ul>
        <li><b>Captain, College Football Team:</b> Led a 15+ member squad in inter-college tournaments through strategic planning and on-field coordination.</li>
        <li><b>Competitive Programming:</b> Solved 150+ Data Structures and Algorithms problems spanning arrays, strings, recursion, searching, sorting, and hashing.</li>
        <li><b>Hackathons:</b> Led and collaborated on AI/ML solutions across multiple hackathons, from ideation to working prototypes.</li>
      </ul>
    </body>
    </html>
    """

    story = fitz.Story(html_content)
    writer = fitz.DocumentWriter("public/resume.pdf")
    page_rect = fitz.Rect(0, 0, 595, 842) # A4
    content_rect = fitz.Rect(32, 28, 563, 814)

    more = 1
    page_num = 0
    while more:
        device = writer.begin_page(page_rect)
        more, _ = story.place(content_rect)
        story.draw(device)
        writer.end_page()
        page_num += 1

    writer.close()
    print(f"Generated public/resume.pdf with {page_num} page(s).")

if __name__ == "__main__":
    generate_pdf()
