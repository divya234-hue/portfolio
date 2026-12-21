import type { LucideIcon } from 'lucide-react'
import { Binary, Brain, Sparkles, Server, Wrench, Cpu } from 'lucide-react'

export interface SkillGroup {
  id: string
  title: string
  blurb: string
  icon: LucideIcon
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    blurb: 'Python is my daily driver; the rest fill specific gaps.',
    icon: Binary,
    skills: ['Python', 'Java', 'SQL', 'R', 'TypeScript'],
  },
  {
    id: 'ml',
    title: 'AI & Machine Learning',
    blurb: 'Classical models, neural networks and honest evaluation.',
    icon: Brain,
    skills: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Scikit-learn', 'TensorFlow'],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    blurb: 'Retrieval, orchestration and grounding for LLM apps.',
    icon: Sparkles,
    skills: ['LLMs', 'RAG', 'LangChain', 'LangGraph', 'Embeddings', 'Vector Databases', 'Prompt Engineering'],
  },
  {
    id: 'backend',
    title: 'Backend',
    blurb: 'Typed APIs that put models behind clean contracts.',
    icon: Server,
    skills: ['FastAPI', 'REST APIs'],
  },
  {
    id: 'tools',
    title: 'Tools',
    blurb: 'The everyday kit for shipping and reproducing work.',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Docker'],
  },
  {
    id: 'cs',
    title: 'Core CS',
    blurb: 'Fundamentals that keep systems correct and fast.',
    icon: Cpu,
    skills: ['DSA', 'OOP', 'DBMS', 'Computer Networks'],
  },
]
