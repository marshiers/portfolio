type Project = {
  name: string
  description: string
  link: string
  video: string
  id: string
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  link: string
  id: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const PROJECTS: Project[] = [
  {
    name: 'ADD-ML',
    description:
      'Automative metallurgy defect sensing using computer vision.',
    link: 'https://github.com/marshiers/ADD-ML',
    video:
      '',
    id: 'project1',
  },
  {
    name: 'FNA-ML',
    description: 'Ultra-low footprint LSTM for financial fraud detection.',
    link: 'https://github.com/marshiers/FNA-ML/',
    video:
      '',
    id: 'project2',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'HCLTech',
    title: 'Software Engineering Intern',
    start: 'November 2022',
    end: 'February 2023',
    link: 'https://hcltech.com/',
    id: 'work1',
  },
  {
    company: 'IBM Australia',
    title: 'Work Experience',
    start: 'March 2021',
    end: 'April 2021',
    link: 'https://ibm.com/',
    id: 'work2',
  },
]

export const BLOG_POSTS: BlogPost[] = [
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/marshiers',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/rishimerai',
  }
]

export const EMAIL = 'contact@rishimerai.com'
