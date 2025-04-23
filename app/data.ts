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
    link: 'https://pro.motion-primitives.com/',
    // video:
    //   'https://res.cloudinary.com/read-cv/video/upload/t_v_b/v1/1/profileItems/W2azTw5BVbMXfj7F53G92hMVIn32/newProfileItem/d898be8a-7037-4c71-af0c-8997239b050d.mp4?_a=DATAdtAAZAA0',
    id: 'project1',
  },
  {
    name: 'FNA-ML',
    description: 'Ultra-low footprint LSTM for financial fraud detection.',
    link: 'https://motion-primitives.com/',
    // video:
    //   'https://res.cloudinary.com/read-cv/video/upload/t_v_b/v1/1/profileItems/W2azTw5BVbMXfj7F53G92hMVIn32/XSfIvT7BUWbPRXhrbLed/ee6871c9-8400-49d2-8be9-e32675eabf7e.mp4?_a=DATAdtAAZAA0',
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
