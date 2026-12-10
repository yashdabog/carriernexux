from schemas import (
    CareerRoadmap,
    LearningPhase,
    LearningResource,
    PracticalTask,
    ProjectSuggestion,
    RoadmapRequest,
)


def build_demo_roadmap(payload: RoadmapRequest) -> CareerRoadmap:
    """Return a clearly labeled sample demo roadmap when GEMINI_API_KEY is not configured."""
    goal = payload.career_goal
    skills_text = ", ".join(payload.current_skills) if payload.current_skills else "Foundational problem-solving"

    return CareerRoadmap(
        career_goal=goal,
        career_overview=(
            f"This is a sample demonstration roadmap for becoming a {goal}, tailored for a "
            f"{payload.experience_level.lower()} learner ({payload.education_level}) studying "
            f"{payload.daily_learning_time}. Starting from your current background ({skills_text}), "
            "this path progresses from core fundamentals to production-ready projects and interview readiness."
        ),
        estimated_duration="5–6 Months (Demo Estimate)",
        required_technical_skills=[
            "Python & Clean Software Engineering",
            "Data Structures & Algorithms",
            "Mathematics for Machine Learning (Linear Algebra & Probability)",
            "Supervised & Unsupervised Machine Learning",
            "Deep Learning & Neural Networks",
            "LLM Application Engineering & Prompting",
            "API Development & Model Deployment",
        ],
        recommended_technologies_and_tools=[
            "Python 3.12",
            "NumPy & Pandas",
            "Scikit-Learn",
            "PyTorch",
            "FastAPI",
            "Docker",
            "Git & GitHub",
            "Hugging Face / Gemini API",
        ],
        learning_phases=[
            LearningPhase(
                id="phase-1",
                phase_number=1,
                title="Foundations & Python Engineering",
                duration="Weeks 1–4",
                milestone_summary="Weekly milestones: Python fluency, Git workflow, and NumPy/Pandas data manipulation.",
                topics_to_learn=[
                    "Python data structures, OOP, and virtual environments",
                    "Version control with Git and GitHub pull requests",
                    "Linear algebra vectors/matrices and basic probability",
                    "Data cleaning and exploratory analysis with Pandas",
                ],
                technologies_to_master=["Python", "Git", "NumPy", "Pandas", "Jupyter"],
                practical_tasks=[
                    PracticalTask(
                        id="p1-t1",
                        title="Set up reproducible Python dev environment",
                        description="Configure uv/venv, Git, and a clean project template with linting.",
                    ),
                    PracticalTask(
                        id="p1-t2",
                        title="Complete 15 Python & NumPy data manipulation exercises",
                        description="Practice vectorized operations, broadcasting, and Pandas aggregations.",
                    ),
                    PracticalTask(
                        id="p1-t3",
                        title="Publish an Exploratory Data Analysis notebook",
                        description="Analyze a public dataset and document key findings on GitHub.",
                    ),
                ],
                project_suggestions=[
                    ProjectSuggestion(
                        title="Interactive Job Market Data Explorer",
                        description="Clean and visualize tech salary and skill demand trends from a CSV dataset.",
                        skills_applied=["Python", "Pandas", "Data Visualization"],
                    )
                ],
            ),
            LearningPhase(
                id="phase-2",
                phase_number=2,
                title="Core Machine Learning & Evaluation",
                duration="Weeks 5–10",
                milestone_summary="Bi-weekly milestones: Regression, classification, cross-validation, and feature engineering.",
                topics_to_learn=[
                    "Supervised learning: linear/logistic regression, trees, ensembles",
                    "Train/validation/test splits, cross-validation, and bias-variance tradeoff",
                    "Feature engineering, pipelines, and hyperparameter tuning",
                    "Evaluation metrics: precision, recall, F1, ROC-AUC, RMSE",
                ],
                technologies_to_master=["Scikit-Learn", "XGBoost", "Matplotlib", "Seaborn"],
                practical_tasks=[
                    PracticalTask(
                        id="p2-t1",
                        title="Build an end-to-end Scikit-Learn pipeline",
                        description="Combine preprocessing transformers and estimators without data leakage.",
                    ),
                    PracticalTask(
                        id="p2-t2",
                        title="Compare 4 models with cross-validation",
                        description="Benchmark baseline vs. tuned tree ensembles on a tabular classification task.",
                    ),
                    PracticalTask(
                        id="p2-t3",
                        title="Write an error analysis report",
                        description="Inspect confusion matrices and misclassified examples to improve features.",
                    ),
                ],
                project_suggestions=[
                    ProjectSuggestion(
                        title="Customer Churn Prediction Engine",
                        description="Train, evaluate, and explain a churn classifier using SHAP feature importance.",
                        skills_applied=["Scikit-Learn", "XGBoost", "Model Evaluation"],
                    )
                ],
            ),
            LearningPhase(
                id="phase-3",
                phase_number=3,
                title="Deep Learning & Generative AI Systems",
                duration="Weeks 11–18",
                milestone_summary="Monthly milestones: Neural networks in PyTorch, Transformers, and RAG/LLM apps.",
                topics_to_learn=[
                    "Backpropagation, optimizers, regularization, and PyTorch training loops",
                    "Transformer architecture, attention mechanisms, and embeddings",
                    "Prompt engineering, structured outputs, and Retrieval-Augmented Generation (RAG)",
                    "Evaluating LLM outputs for accuracy, latency, and safety",
                ],
                technologies_to_master=["PyTorch", "Hugging Face", "Gemini API", "Vector Databases"],
                practical_tasks=[
                    PracticalTask(
                        id="p3-t1",
                        title="Implement a PyTorch classifier from scratch",
                        description="Write custom Dataset, DataLoader, training loop, and validation logging.",
                    ),
                    PracticalTask(
                        id="p3-t2",
                        title="Build a semantic search & RAG prototype",
                        description="Chunk documents, generate embeddings, and retrieve grounded answers.",
                    ),
                    PracticalTask(
                        id="p3-t3",
                        title="Add structured JSON output & evaluation tests",
                        description="Enforce schema validation and test 20 edge-case prompts.",
                    ),
                ],
                project_suggestions=[
                    ProjectSuggestion(
                        title="Domain-Specific AI Study Assistant",
                        description="A RAG-powered Q&A assistant with citations and evaluation metrics.",
                        skills_applied=["Embeddings", "LLM APIs", "Prompt Engineering"],
                    )
                ],
            ),
            LearningPhase(
                id="phase-4",
                phase_number=4,
                title="Production Deployment & Career Readiness",
                duration="Weeks 19–24",
                milestone_summary="Weekly milestones: FastAPI serving, Dockerization, portfolio polish, and mock interviews.",
                topics_to_learn=[
                    "Serving ML/AI models with FastAPI and Pydantic validation",
                    "Containerizing services with Docker and environment management",
                    "Monitoring latency, logging, and graceful error handling",
                    "System design for AI applications and behavioral storytelling",
                ],
                technologies_to_master=["FastAPI", "Docker", "pytest", "GitHub Actions"],
                practical_tasks=[
                    PracticalTask(
                        id="p4-t1",
                        title="Wrap an AI model in a FastAPI service",
                        description="Expose typed REST endpoints with health checks and automated tests.",
                    ),
                    PracticalTask(
                        id="p4-t2",
                        title="Containerize and run locally with Docker",
                        description="Write a multi-stage Dockerfile and verify reproducible builds.",
                    ),
                    PracticalTask(
                        id="p4-t3",
                        title="Complete 3 mock technical & system design interviews",
                        description="Practice explaining architecture trade-offs and project metrics clearly.",
                    ),
                ],
                project_suggestions=[
                    ProjectSuggestion(
                        title="Production-Ready AI Microservice",
                        description="Deploy a containerized FastAPI + frontend AI app with automated tests.",
                        skills_applied=["FastAPI", "Docker", "System Design"],
                    )
                ],
            ),
        ],
        practical_projects=[
            ProjectSuggestion(
                title="End-to-End Predictive Analytics App",
                description="Full ML pipeline with data validation, model tracking, and interactive web UI.",
                skills_applied=["Python", "Scikit-Learn", "FastAPI"],
            ),
            ProjectSuggestion(
                title="Grounded Knowledge Assistant (RAG)",
                description="Document ingestion, semantic retrieval, and cited AI responses.",
                skills_applied=["Embeddings", "Vector Search", "LLM APIs"],
            ),
            ProjectSuggestion(
                title="Containerized AI Portfolio Flagship",
                description="Deployed full-stack AI application with CI tests and clean README documentation.",
                skills_applied=["Docker", "React", "FastAPI", "Testing"],
            ),
        ],
        learning_resources=[
            LearningResource(
                title="Fast.ai Practical Deep Learning",
                resource_type="Course",
                provider="fast.ai",
                description="Top-down, hands-on deep learning course focused on building real models.",
                url="https://course.fast.ai/",
            ),
            LearningResource(
                title="Google Gemini API Documentation",
                resource_type="Documentation",
                provider="Google AI for Developers",
                description="Official guides for structured outputs, embeddings, and Gemini SDKs.",
                url="https://ai.google.dev/gemini-api/docs",
            ),
            LearningResource(
                title="Scikit-Learn User Guide",
                resource_type="Documentation",
                provider="Scikit-Learn",
                description="Comprehensive reference for classical ML algorithms and pipelines.",
                url="https://scikit-learn.org/stable/user_guide.html",
            ),
            LearningResource(
                title="Full Stack Deep Learning",
                resource_type="Course",
                provider="Full Stack Deep Learning",
                description="Best practices for shipping, testing, and operating ML/LLM systems.",
                url="https://fullstackdeeplearning.com/",
            ),
        ],
        final_career_preparation_steps=[
            "Publish 2–3 well-documented flagship projects on GitHub with architecture diagrams and live demos.",
            "Tailor your resume and LinkedIn to highlight measurable outcomes (accuracy, latency, users served).",
            "Practice 30+ data structures, Python coding, and AI system design problems.",
            "Conduct mock interviews and prepare concise STAR stories for each major project.",
            "Apply consistently while networking with engineers in target communities and open-source repos.",
        ],
        is_demo=True,
        demo_notice=(
            "Demo Mode: No GEMINI_API_KEY is configured on the backend. "
            "Showing a sample demonstration roadmap. Add GEMINI_API_KEY in backend/.env for live AI generation."
        ),
    )
