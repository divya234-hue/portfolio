/**
 * Projects exactly as listed on Divya's resume, with descriptions taken from the resume only.
 * Add a `demo` URL to any project once it is deployed and a Live Demo button appears.
 */

export interface Project {
  id: string
  name: string
  kicker: string
  problem: string
  solution: string
  highlights: string[]
  stack: string[]
  repo: string
  demo?: string
  image?: { src: string; alt: string }
  /** Short pipeline shown in the card's visual header when there is no screenshot */
  pipeline: string[]
  note?: string
}

const gh = 'https://github.com/divya234-hue'
const base = import.meta.env.BASE_URL

export const projects: Project[] = [
  {
    id: 'sahaara',
    name: 'AI Stress and Trauma Assessment System',
    kicker: 'Helpline 14566 prototype',
    problem: 'A national helpline needs to turn call audio into text and spot stress and trauma indicators, without paid APIs or cloud services.',
    solution:
      'A full-stack, locally run prototype that transcribes Hindi and English call audio with Whisper and extracts NLP-based stress and trauma indicators for human reviewers.',
    highlights: [
      'Experimental, rule-based Stress Vulnerability Index (Low / Moderate / High / Critical) from text indicators and speech features (Librosa)',
      'Support recommendations for human reviewers',
      'FastAPI + Pydantic backend with role-based access (Administrator, Operator, Reviewer) and audit logging',
      'React dashboard for case intake, assessment and review',
    ],
    stack: ['FastAPI', 'React', 'Whisper', 'SQLAlchemy', 'SQLite'],
    repo: `${gh}/AI-Trauma-Assessment-System`,
    image: { src: `${base}projects/sahaara-overview.webp`, alt: 'Overview dashboard of the trauma assessment prototype showing case counts and recent activity' },
    pipeline: ['Call audio', 'Whisper', 'Indicators', 'Human review'],
    note: 'A triage-support tool, not diagnostic, using only synthetic data.',
  },
  {
    id: 'rag-engine',
    name: 'Semantic Cache RAG Engine',
    kicker: 'Retrieval-Augmented Generation',
    problem: 'Answering questions from documents needs grounded answers with sources, without paying for the same LLM answer twice.',
    solution:
      'A full-stack RAG application that ingests .txt and PDF files, chunks and embeds them (all-MiniLM-L6-v2), and indexes them in Qdrant to return answers with citations and retrieval scores.',
    highlights: [
      'Tenant-scoped semantic answer cache with similarity threshold, TTL and invalidation on corpus change',
      'Confidence-based escalation across local and optional LLM providers (OpenAI, Groq, Gemini, Ollama)',
      'Isolated pytest tests with mocked providers',
    ],
    stack: ['FastAPI', 'React', 'TypeScript', 'Qdrant', 'Sentence Transformers'],
    repo: `${gh}/Semantic-Cache-Cost-Aware-RAG-Engine`,
    pipeline: ['Ingest', 'Embed', 'Cache check', 'Answer + citations'],
  },
  {
    id: 'translation',
    name: 'Language Translation AI',
    kicker: 'Neural machine translation',
    problem: 'Translation without depending on a third-party translation API.',
    solution:
      'A translation web app that runs MarianMT neural models locally for English to and from French, German, Spanish and Hindi.',
    highlights: [
      'In-memory caching and input validation',
      'Latency logging and automatic CPU/GPU selection',
      'Mocked pytest suite and a Dockerized FastAPI backend',
    ],
    stack: ['PyTorch', 'Hugging Face Transformers', 'MarianMT', 'FastAPI', 'React', 'Docker'],
    repo: `${gh}/language-translator`,
    pipeline: ['Text', 'MarianMT', 'Cache', 'Translation'],
  },
  {
    id: 'mental-health',
    name: 'Mental Health Score Predictor',
    kicker: 'Regression · model comparison',
    problem: 'Estimating a student mental-health score from tabular data, and checking which model actually does better.',
    solution:
      'Compared Linear Regression and Random Forest on a 5,000-row student dataset and served the saved pipeline through a FastAPI prediction endpoint and web form.',
    highlights: [
      'Preprocessing pipeline: scaling, log transform, ordinal and one-hot encoding',
      'Random Forest scored test R² 0.878 vs 0.740 for Linear Regression on a single 70/30 split, with a noted train-test gap',
    ],
    stack: ['Scikit-learn', 'Pandas', 'FastAPI'],
    repo: `${gh}/mental-health-score-`,
    pipeline: ['Data', 'Preprocess', 'Random Forest', 'FastAPI'],
    note: 'Educational, non-clinical demo.',
  },
  {
    id: 'face-emotion',
    name: 'Face Emotion Detection',
    kicker: 'Computer vision · CNN',
    problem: 'Recognizing facial emotions from images and live video.',
    solution:
      'A CNN (three convolutional blocks, dropout, Adam) that classifies 7 emotions, trained on a ~49,800-image dataset.',
    highlights: [
      'Augmentation and early stopping',
      'Confusion-matrix and classification-report evaluation script',
      'OpenCV Haar Cascade face detection for single-image and real-time webcam inference',
    ],
    stack: ['TensorFlow', 'Keras', 'OpenCV'],
    repo: `${gh}/face-emotion-detection`,
    pipeline: ['Webcam', 'Face detect', 'CNN', '7 emotions'],
  },
  {
    id: 'echosaathi',
    name: 'EchoSaathi',
    kicker: 'Accessibility · voice AI',
    problem: 'Spoken conversations shut out people who cannot hear or speak.',
    solution: 'An AI-powered accessibility assistant for voice-assisted communication.',
    highlights: ['Real-time speech-to-text', 'Multilingual text-to-speech', 'Voice-assisted communication'],
    stack: ['React', 'TypeScript', 'Python', 'WebSockets'],
    repo: `${gh}/EchoSaathi`,
    pipeline: ['Speech', 'Text', 'Reply', 'Speech'],
  },
]
