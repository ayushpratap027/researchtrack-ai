
export interface Week {
  id: number;
  title: string;
  focus: string;
  topics: string[];
  tasks: string[];
  deliverable: string;
  project?: string;
}

export interface Stage {
  id: number;
  title: string;
  subtitle: string;
  startWeek: number;
  endWeek: number;
  weeks: Week[];
}

const weekData: Week[] = [
  {
    id: 1,
    title: "Development Environment and Git",
    focus: "Set up your AI engineering workspace and learn software development fundamentals.",
    topics: ["VS Code and terminal", "Git and GitHub", "Python environment setup", "Basic command-line usage"],
    tasks: ["Set up your development environment", "Create and push a GitHub repository", "Practise Git add, commit, branch, merge and push"],
    deliverable: "A working GitHub repository containing your first project."
  },
  {
    id: 2,
    title: "Python Programming Foundations",
    focus: "Build a strong foundation in Python programming.",
    topics: ["Variables and data types", "Conditions and loops", "Functions", "Lists, tuples, sets and dictionaries"],
    tasks: ["Solve 15 Python programming problems", "Write reusable Python functions", "Build a small command-line application"],
    deliverable: "A Python application demonstrating core programming concepts."
  },
  {
    id: 3,
    title: "Python for Software Development",
    focus: "Learn to write structured, reusable and maintainable Python code.",
    topics: ["Classes and objects", "Modules and packages", "Exceptions", "File handling", "Virtual environments"],
    tasks: ["Build a multi-file Python application", "Implement file reading and writing", "Add exception handling and basic tests"],
    deliverable: "A modular Python application with basic tests."
  },
  {
    id: 4,
    title: "NumPy, Pandas and Data Handling",
    focus: "Learn the Python tools used for data processing and analysis.",
    topics: ["NumPy arrays", "Vectorization", "Pandas DataFrames", "Data cleaning", "Matplotlib"],
    tasks: ["Analyse a real-world CSV dataset", "Handle missing values and outliers", "Create exploratory data visualizations"],
    deliverable: "An exploratory data analysis notebook."
  },
  {
    id: 5,
    title: "Mathematics for Machine Learning",
    focus: "Understand the mathematical foundations behind machine learning.",
    topics: ["Vectors and matrices", "Matrix multiplication", "Norms and distances", "Derivatives", "Gradients"],
    tasks: ["Implement vector and matrix operations with NumPy", "Calculate gradients for simple functions", "Study the geometry of linear transformations"],
    deliverable: "A notebook demonstrating essential linear algebra and calculus operations."
  },
  {
    id: 6,
    title: "Probability and Statistics",
    focus: "Understand uncertainty, distributions and statistical reasoning.",
    topics: ["Probability rules", "Random variables", "Common distributions", "Expectation and variance", "Hypothesis testing"],
    tasks: ["Simulate probability distributions", "Perform statistical analysis on a dataset", "Explain confidence intervals and hypothesis tests"],
    deliverable: "A statistical analysis notebook."
  },
  {
    id: 7,
    title: "Classical Machine Learning",
    focus: "Understand and implement fundamental machine learning algorithms.",
    topics: ["Regression", "Classification", "Decision trees", "Random forests", "SVM", "Clustering", "Model evaluation"],
    tasks: ["Train regression and classification models", "Compare multiple algorithms", "Evaluate models using appropriate metrics"],
    deliverable: "A comparative machine learning experiment."
  },
  {
    id: 8,
    title: "End-to-End Machine Learning Project",
    focus: "Build and evaluate a complete machine learning pipeline.",
    topics: ["Data preprocessing", "Feature engineering", "Model selection", "Cross-validation", "Error analysis"],
    tasks: ["Build a fraud detection pipeline", "Compare at least three models", "Document results and limitations"],
    deliverable: "Project 1: Fraud Detection Pipeline",
    project: "Project 1 of 7"
  },
  {
    id: 9,
    title: "Neural Network Fundamentals",
    focus: "Understand how artificial neural networks learn.",
    topics: ["Perceptrons", "Activation functions", "Forward propagation", "Loss functions", "Network architecture"],
    tasks: ["Implement a single neuron using NumPy", "Build a small feedforward network", "Compare activation and loss functions"],
    deliverable: "A neural network implemented from scratch."
  },
  {
    id: 10,
    title: "Backpropagation and Optimization",
    focus: "Understand how neural networks calculate gradients and update parameters.",
    topics: ["Chain rule", "Backpropagation", "Gradient descent", "SGD", "Adam", "Learning rate"],
    tasks: ["Derive gradients for a small network", "Implement gradient descent", "Experiment with optimizers and learning rates"],
    deliverable: "A working neural network training implementation."
  },
  {
    id: 11,
    title: "PyTorch Foundations",
    focus: "Learn to build and train neural networks using PyTorch.",
    topics: ["Tensors", "Autograd", "Datasets and DataLoaders", "nn.Module", "Training loops"],
    tasks: ["Implement a PyTorch training loop", "Train a model on a standard dataset", "Save and load model checkpoints"],
    deliverable: "A reproducible PyTorch training notebook."
  },
  {
    id: 12,
    title: "Deep Learning Architectures",
    focus: "Understand the major neural network architectures.",
    topics: ["CNNs", "RNNs", "LSTMs", "Sequence modelling", "Representation learning"],
    tasks: ["Train a CNN on an image dataset", "Implement a basic sequence model", "Compare architecture strengths and limitations"],
    deliverable: "A comparative deep learning experiment."
  },
  {
    id: 13,
    title: "Training and Generalization",
    focus: "Learn how to improve model performance and prevent overfitting.",
    topics: ["Bias and variance", "Regularization", "Dropout", "Batch normalization", "Learning-rate scheduling"],
    tasks: ["Compare regularization techniques", "Plot training and validation curves", "Perform systematic error analysis"],
    deliverable: "An experiment report on model generalization."
  },
  {
    id: 14,
    title: "Research Methodology and Experiment Tracking",
    focus: "Develop habits for conducting reliable machine learning experiments.",
    topics: ["Research questions", "Baselines", "Ablation studies", "Reproducibility", "Experiment tracking"],
    tasks: ["Define a research question", "Reproduce a baseline experiment", "Track configurations and results"],
    deliverable: "A reproducible experiment log."
  },
  {
    id: 15,
    title: "Reading and Understanding Research Papers",
    focus: "Learn how to read, analyse and implement research papers.",
    topics: ["Paper structure", "Literature review", "Methodology analysis", "Mathematical notation", "Critical evaluation"],
    tasks: ["Read and summarize a selected paper", "Identify its assumptions and limitations", "Implement its central method"],
    deliverable: "A paper summary and implementation plan."
  },
  {
    id: 16,
    title: "Research Paper Reproduction",
    focus: "Reproduce a published deep learning method and compare results.",
    topics: ["Baseline implementation", "Dataset preparation", "Hyperparameter configuration", "Evaluation", "Reproducibility"],
    tasks: ["Reproduce a selected paper's main experiment", "Compare your results with the reported results", "Document deviations and observations"],
    deliverable: "Project 2: Research Paper Reproduction",
    project: "Project 2 of 7"
  },
  {
    id: 17,
    title: "Natural Language Processing Foundations",
    focus: "Understand how computers represent and process human language.",
    topics: ["Text preprocessing", "Tokenization", "Vocabulary", "Word embeddings", "Language modelling"],
    tasks: ["Build a text preprocessing pipeline", "Train or use word embeddings", "Explore text classification"],
    deliverable: "A basic NLP pipeline."
  },
  {
    id: 18,
    title: "Attention Mechanism",
    focus: "Understand the attention mechanism that underlies Transformers.",
    topics: ["Query, Key and Value", "Scaled dot-product attention", "Self-attention", "Multi-head attention", "Positional encoding"],
    tasks: ["Implement scaled dot-product attention", "Visualize attention weights", "Experiment with multi-head attention"],
    deliverable: "A working attention implementation."
  },
  {
    id: 19,
    title: "Transformer Architecture",
    focus: "Understand the complete Transformer architecture.",
    topics: ["Encoder and decoder", "Residual connections", "Layer normalization", "Feedforward layers", "Causal masking"],
    tasks: ["Implement a small Transformer block", "Trace the flow of token representations", "Study encoder-only, decoder-only and encoder-decoder models"],
    deliverable: "A small Transformer implementation."
  },
  {
    id: 20,
    title: "Large Language Model Foundations",
    focus: "Understand how modern large language models are built.",
    topics: ["Subword tokenization", "Pretraining", "Next-token prediction", "Scaling laws", "Inference"],
    tasks: ["Explore a pretrained language model", "Inspect tokenization behaviour", "Run text generation with a local model"],
    deliverable: "An LLM exploration notebook."
  },
  {
    id: 21,
    title: "LLM APIs and Prompt Engineering",
    focus: "Learn to use language models through APIs and structured prompts.",
    topics: ["LLM APIs", "System and user messages", "Structured outputs", "Function calling", "Prompt design"],
    tasks: ["Build an application using an LLM API", "Implement structured JSON output", "Experiment with prompt variations"],
    deliverable: "A small LLM-powered application."
  },
  {
    id: 22,
    title: "Fine-Tuning Language Models",
    focus: "Understand the complete fine-tuning workflow.",
    topics: ["Instruction tuning", "Dataset preparation", "Supervised fine-tuning", "Training configuration", "Evaluation"],
    tasks: ["Prepare an instruction dataset", "Fine-tune a small pretrained model", "Compare its outputs before and after fine-tuning"],
    deliverable: "A fine-tuned language model."
  },
  {
    id: 23,
    title: "Parameter-Efficient Fine-Tuning",
    focus: "Learn efficient methods for adapting large language models.",
    topics: ["LoRA", "QLoRA", "Adapters", "Quantization", "Memory requirements"],
    tasks: ["Implement LoRA fine-tuning", "Experiment with quantization", "Measure training memory and performance"],
    deliverable: "An efficient fine-tuning experiment."
  },
  {
    id: 24,
    title: "LLM Fine-Tuning Benchmark",
    focus: "Compare language model adaptation strategies systematically.",
    topics: ["Baseline models", "Fine-tuning configurations", "Evaluation metrics", "Efficiency comparison", "Result analysis"],
    tasks: ["Compare full fine-tuning and PEFT", "Benchmark quality and resource usage", "Prepare a technical report"],
    deliverable: "Project 3: LLM Fine-Tuning Benchmark",
    project: "Project 3 of 7"
  },
  {
    id: 25,
    title: "Embeddings and Semantic Search",
    focus: "Understand vector embeddings and semantic retrieval.",
    topics: ["Embedding models", "Dense vectors", "Cosine similarity", "Bi-encoders", "Embedding evaluation"],
    tasks: ["Generate document embeddings", "Build semantic search", "Compare embedding models"],
    deliverable: "A semantic search application."
  },
  {
    id: 26,
    title: "Vector Databases and Retrieval",
    focus: "Learn how to store, index and retrieve vector representations.",
    topics: ["Vector indexes", "FAISS", "Vector databases", "Metadata filtering", "Approximate nearest neighbours"],
    tasks: ["Create a FAISS index", "Build metadata-aware retrieval", "Compare retrieval configurations"],
    deliverable: "A vector retrieval system."
  },
  {
    id: 27,
    title: "Retrieval-Augmented Generation",
    focus: "Build a complete RAG pipeline.",
    topics: ["Document ingestion", "Chunking", "Embedding generation", "Retrieval", "Context construction", "Generation"],
    tasks: ["Build a document ingestion pipeline", "Connect retrieval to an LLM", "Answer questions using retrieved documents"],
    deliverable: "A basic end-to-end RAG application."
  },
  {
    id: 28,
    title: "Advanced Retrieval and Reranking",
    focus: "Improve retrieval quality using advanced retrieval methods.",
    topics: ["Hybrid search", "BM25", "Cross-encoders", "Reranking", "Query expansion", "Chunking strategies"],
    tasks: ["Compare dense and sparse retrieval", "Implement a cross-encoder reranker", "Measure retrieval improvements"],
    deliverable: "An improved retrieval pipeline."
  },
  {
    id: 29,
    title: "RAG Evaluation",
    focus: "Measure the quality and reliability of RAG systems.",
    topics: ["Recall and precision", "MRR and nDCG", "Faithfulness", "Answer relevance", "Groundedness"],
    tasks: ["Create a RAG evaluation dataset", "Measure retrieval and answer quality", "Compare two RAG configurations"],
    deliverable: "A RAG evaluation report."
  },
  {
    id: 30,
    title: "LangGraph and Stateful Workflows",
    focus: "Build stateful, multi-step LLM workflows.",
    topics: ["Graph-based workflows", "Nodes and edges", "State management", "Conditional routing", "Persistence"],
    tasks: ["Build a multi-step LangGraph workflow", "Implement conditional routing", "Add state persistence"],
    deliverable: "A stateful LLM workflow."
  },
  {
    id: 31,
    title: "AI Agents and Tool Use",
    focus: "Understand and build agents that can use tools to complete tasks.",
    topics: ["Agent loops", "Tool calling", "Planning", "Memory", "Human approval", "MCP fundamentals"],
    tasks: ["Build an agent with external tools", "Add a human approval step", "Experiment with agent memory and failure handling"],
    deliverable: "A tool-using AI agent."
  },
  {
    id: 32,
    title: "Research Paper Assistant",
    focus: "Combine retrieval, LLMs and agent workflows into a useful research tool.",
    topics: ["PDF ingestion", "Citation-aware retrieval", "RAG", "Agent workflows", "Evaluation"],
    tasks: ["Build a research paper assistant", "Support document-based question answering", "Evaluate answer quality and citation accuracy"],
    deliverable: "Project 4: Advanced RAG Research Assistant",
    project: "Project 4 of 7"
  },
  {
    id: 33,
    title: "Software Engineering for AI",
    focus: "Structure AI applications for maintainability and collaboration.",
    topics: ["Project architecture", "Python packaging", "Type hints", "Logging", "Testing", "Code quality"],
    tasks: ["Refactor an ML project into modules", "Add unit tests and logging", "Document installation and usage"],
    deliverable: "A maintainable Python project."
  },
  {
    id: 34,
    title: "Backend Development with FastAPI",
    focus: "Expose AI models through reliable APIs.",
    topics: ["HTTP fundamentals", "REST APIs", "FastAPI", "Request validation", "Async endpoints"],
    tasks: ["Build a FastAPI application", "Create prediction and generation endpoints", "Add request validation and error handling"],
    deliverable: "An API serving an AI model."
  },
  {
    id: 35,
    title: "Databases and Data Management",
    focus: "Learn how to store and retrieve application data.",
    topics: ["SQL", "PostgreSQL", "Database schema", "Relationships", "Migrations", "ORM basics"],
    tasks: ["Design a relational schema", "Connect an application to PostgreSQL", "Implement CRUD operations"],
    deliverable: "A database-backed application."
  },
  {
    id: 36,
    title: "Authentication and Application Security",
    focus: "Understand how to protect AI applications and user data.",
    topics: ["Authentication", "Authorization", "JWT", "Secrets management", "Input validation", "Access control"],
    tasks: ["Add user authentication", "Implement role-based access", "Move credentials into environment variables"],
    deliverable: "A protected API application."
  },
  {
    id: 37,
    title: "Docker and Containerization",
    focus: "Package AI applications into reproducible environments.",
    topics: ["Images and containers", "Dockerfile", "Docker Compose", "Volumes", "Networking"],
    tasks: ["Containerize an AI application", "Run the API and database using Compose", "Document the deployment steps"],
    deliverable: "A containerized AI application."
  },
  {
    id: 38,
    title: "CI/CD and Software Delivery",
    focus: "Automate testing and application delivery.",
    topics: ["GitHub Actions", "Automated tests", "Build pipelines", "Deployment workflows", "Versioning"],
    tasks: ["Create a GitHub Actions workflow", "Run tests on every push", "Automate a deployment step"],
    deliverable: "A working CI pipeline."
  },
  {
    id: 39,
    title: "MLOps and Model Monitoring",
    focus: "Manage model versions, experiments and production performance.",
    topics: ["Experiment tracking", "Model registry", "Data drift", "Model monitoring", "Observability"],
    tasks: ["Track experiments", "Version a trained model", "Create a basic monitoring report"],
    deliverable: "An ML experiment and monitoring workflow."
  },
  {
    id: 40,
    title: "Cloud Deployment",
    focus: "Deploy AI applications to a cloud environment.",
    topics: ["Cloud fundamentals", "Compute and storage", "Environment configuration", "Deployment", "Scaling"],
    tasks: ["Deploy an API application", "Configure environment variables", "Test the deployed service"],
    deliverable: "A publicly accessible AI application."
  },
  {
    id: 41,
    title: "AI System Design",
    focus: "Design scalable and reliable AI-powered systems.",
    topics: ["System requirements", "Architecture diagrams", "Caching", "Queues", "Scalability", "Cost and latency"],
    tasks: ["Design a RAG system architecture", "Estimate storage and inference requirements", "Identify bottlenecks and failure points"],
    deliverable: "An AI system design document."
  },
  {
    id: 42,
    title: "Production AI Research Assistant",
    focus: "Bring backend, retrieval, deployment and monitoring together.",
    topics: ["Application integration", "Authentication", "Database persistence", "Deployment", "Monitoring", "Documentation"],
    tasks: ["Build and deploy a production-style AI assistant", "Add user data persistence and monitoring", "Write a technical architecture document"],
    deliverable: "Project 5: Production AI Research Assistant",
    project: "Project 5 of 7"
  },
  {
    id: 43,
    title: "GPU and CUDA Fundamentals",
    focus: "Understand GPU architecture and parallel programming.",
    topics: ["CPU vs GPU", "CUDA programming model", "Threads and blocks", "Memory hierarchy", "Kernel execution"],
    tasks: ["Write a basic CUDA kernel", "Implement vector addition", "Experiment with thread and block configurations"],
    deliverable: "A collection of basic CUDA programs."
  },
  {
    id: 44,
    title: "CUDA Kernels and Parallel Algorithms",
    focus: "Learn to implement and reason about GPU computations.",
    topics: ["Thread indexing", "Memory coalescing", "Shared memory", "Synchronization", "Matrix multiplication"],
    tasks: ["Implement matrix multiplication", "Use shared memory in a kernel", "Compare GPU and CPU execution"],
    deliverable: "A set of parallel GPU kernels."
  },
  {
    id: 45,
    title: "GPU Profiling and Optimization",
    focus: "Identify and optimize GPU performance bottlenecks.",
    topics: ["Profiling", "Kernel launch overhead", "Occupancy", "Memory bandwidth", "Mixed precision"],
    tasks: ["Profile a GPU workload", "Identify a performance bottleneck", "Optimize and benchmark a kernel"],
    deliverable: "A GPU performance analysis report."
  },
  {
    id: 46,
    title: "GPU and LLM Optimization Project",
    focus: "Apply GPU programming and profiling to an AI workload.",
    topics: ["Inference optimization", "Batching", "Memory management", "Kernel benchmarking", "Performance analysis"],
    tasks: ["Choose an AI workload to optimize", "Implement and benchmark an optimization", "Compare speed, memory and output quality"],
    deliverable: "Project 6: GPU and LLM Optimization",
    project: "Project 6 of 7"
  },
  {
    id: 47,
    title: "Distributed Training and Inference",
    focus: "Understand how large models are trained and served across devices.",
    topics: ["Data parallelism", "Model parallelism", "Distributed communication", "Gradient synchronization", "Inference serving"],
    tasks: ["Study distributed training strategies", "Run a small multi-GPU or simulated experiment where available", "Analyse communication and memory overhead"],
    deliverable: "A distributed computing experiment report."
  },
  {
    id: 48,
    title: "Multimodal AI",
    focus: "Understand models that process multiple modalities.",
    topics: ["Vision-language models", "Image embeddings", "Audio models", "Cross-modal representations", "Multimodal retrieval"],
    tasks: ["Experiment with a vision-language model", "Build an image question-answering demo", "Explore a multimodal retrieval task"],
    deliverable: "A multimodal AI prototype."
  },
  {
    id: 49,
    title: "Research Specialization: Extreme Multilabel Classification",
    focus: "Connect modern representation learning with your research on Group Testing.",
    topics: ["Extreme multilabel classification", "Label imbalance and tail labels", "Label correlations", "Group Testing", "Efficient decoding"],
    tasks: ["Review XML and Group Testing literature", "Establish a reproducible baseline", "Implement an improvement to a Group Testing pipeline"],
    deliverable: "Project 7: Improved XML using Group Testing",
    project: "Project 7 of 7"
  },
  {
    id: 50,
    title: "Research Experiments and Ablation Studies",
    focus: "Validate the proposed research contribution systematically.",
    topics: ["Experimental design", "Ablation studies", "Statistical comparison", "Tail-label evaluation", "Efficiency metrics"],
    tasks: ["Run controlled experiments", "Compare against strong baselines", "Analyse precision, recall, latency and memory"],
    deliverable: "A complete experimental results table."
  },
  {
    id: 51,
    title: "Research Writing and Publication Preparation",
    focus: "Turn the research work into a clear technical manuscript.",
    topics: ["Problem formulation", "Related work", "Methodology", "Results", "Limitations", "Scientific writing"],
    tasks: ["Prepare a paper outline", "Write methodology and experiment sections", "Create figures and tables"],
    deliverable: "A research manuscript draft."
  },
  {
    id: 52,
    title: "Career Preparation and Final Portfolio",
    focus: "Prepare for AI engineering and research engineering opportunities.",
    topics: ["ML interviews", "Coding interviews", "ML system design", "Research presentation", "Portfolio and resume"],
    tasks: ["Polish and document all major projects", "Prepare a research presentation", "Practise technical and system-design interviews"],
    deliverable: "A complete AI/ML engineering portfolio and research profile."
  }
];

const stageDefinitions = [
  {
    id: 1,
    title: "Software Engineering and ML Foundations",
    subtitle: "Build programming, mathematics and classical machine learning foundations.",
    startWeek: 1,
    endWeek: 8
  },
  {
    id: 2,
    title: "Deep Learning and Research",
    subtitle: "Understand neural networks, PyTorch and research methodology.",
    startWeek: 9,
    endWeek: 16
  },
  {
    id: 3,
    title: "Transformers and Large Language Models",
    subtitle: "Learn Transformers, LLMs, prompting and fine-tuning.",
    startWeek: 17,
    endWeek: 24
  },
  {
    id: 4,
    title: "RAG, AI Agents and Workflows",
    subtitle: "Build retrieval systems, agents and research assistants.",
    startWeek: 25,
    endWeek: 32
  },
  {
    id: 5,
    title: "Production AI Engineering and MLOps",
    subtitle: "Develop, deploy, monitor and scale real AI applications.",
    startWeek: 33,
    endWeek: 42
  },
  {
    id: 6,
    title: "GPU Computing and Advanced Research",
    subtitle: "Learn GPU optimization, multimodal AI and conduct focused research.",
    startWeek: 43,
    endWeek: 52
  }
];

export const roadmap: Stage[] = stageDefinitions.map((stage) => ({
  ...stage,
  weeks: weekData.filter(
    (week) =>
      week.id >= stage.startWeek && week.id <= stage.endWeek
  )
}));

export const totalWeeks = weekData.length;
export const totalProjects = 7;
