/**
 * Single source of truth for personal details.
 * Every fact here comes from Divya's resume or her public GitHub repositories.
 */

const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Divya Bharti',
  initials: 'DB',
  role: 'AI Engineer',
  tagline: 'Aspiring AI Engineer · Generative AI',
  location: 'Jaipur, Rajasthan, India',
  email: 'db450293@gmail.com',
  githubUser: 'divya234-hue',
  github: 'https://github.com/divya234-hue',
  /**
   * TODO: add your LinkedIn profile URL. While this is empty, every
   * LinkedIn button on the site is hidden automatically so nothing breaks.
   */
  linkedin: '',
  leetcodeUser: 'diviii03',
  leetcode: 'https://leetcode.com/u/diviii03/',
  resume: `${base}resume/Divya_Bharti_Resume.pdf`,
  availability: 'Open to AI/ML Internships',
} as const

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'open-source', label: 'GitHub' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const
