import type { Course, Mentor, FAQItem } from './types';

export const mockMentors: Mentor[] = [
  {
    id: 'mentor1',
    name: 'Dr. Evelyn Reed',
    photoUrl: 'https://placehold.co/300x300.png',
    specialization: 'Frontend Development, UI/UX Design',
    bio: 'Evelyn is a seasoned frontend developer and UI/UX expert with over 10 years of experience in building intuitive and engaging web applications. She is passionate about mentoring aspiring developers.'
  },
  {
    id: 'mentor2',
    name: 'Marcus Chen',
    photoUrl: 'https://placehold.co/300x300.png',
    specialization: 'Backend Engineering, Cloud Architecture',
    bio: 'Marcus is a backend architect specializing in scalable cloud solutions. He has a knack for breaking down complex systems into understandable concepts for his students.'
  },
  {
    id: 'mentor3',
    name: 'Aisha Khan',
    photoUrl: 'https://placehold.co/300x300.png',
    specialization: 'Data Science, Machine Learning',
    bio: 'Aisha is a data scientist with a passion for uncovering insights from data. She enjoys guiding students through the fascinating world of machine learning and AI.'
  },
];

export const mockCourses: Course[] = [
  {
    id: 'swe',
    title: 'Software Engineering Foundations',
    description: 'A comprehensive introduction to software engineering principles and practices.',
    longDescription: 'This meta-course covers the full spectrum of software development, preparing you for a career in tech. You will learn about different specializations and choose your path.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Software Development',
    level: 'Beginner',
    duration: '12 Weeks',
    mentorIds: ['mentor1', 'mentor2'],
    subCourses: [
      {
        id: 'frontend',
        title: 'Frontend Development',
        description: 'Learn to build modern, responsive user interfaces with HTML, CSS, and JavaScript frameworks.',
        imageUrl: 'https://placehold.co/600x400.png',
        category: 'Web Development',
        level: 'Beginner',
        duration: '8 Weeks',
        mentorIds: ['mentor1'],
        prerequisites: ['Basic computer literacy'],
        syllabus: [
          { week: 1, topic: 'Introduction to Web Development', content: 'HTML, CSS, JavaScript basics.'},
          { week: 2, topic: 'Advanced CSS', content: 'Flexbox, Grid, Responsive Design.'},
          { week: 3, topic: 'JavaScript Fundamentals', content: 'Variables, Functions, DOM Manipulation.'},
          { week: 4, topic: 'Introduction to React', content: 'Components, State, Props.'},
        ]
      },
      {
        id: 'backend',
        title: 'Backend Development',
        description: 'Master server-side programming, databases, and API development.',
        imageUrl: 'https://placehold.co/600x400.png',
        category: 'Web Development',
        level: 'Intermediate',
        duration: '10 Weeks',
        mentorIds: ['mentor2'],
        prerequisites: ['Basic programming knowledge (e.g., Python or JavaScript)'],
         syllabus: [
          { week: 1, topic: 'Introduction to Backend', content: 'Node.js, Express.js basics.'},
          { week: 2, topic: 'Databases', content: 'SQL vs NoSQL, PostgreSQL.'},
          { week: 3, topic: 'API Development', content: 'RESTful APIs, Authentication.'},
          { week: 4, topic: 'Deployment', content: 'Docker, Cloud Platforms.'},
        ]
      },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science Bootcamp',
    description: 'Dive into data analysis, machine learning, and data visualization techniques.',
    longDescription: 'This intensive bootcamp will equip you with the skills to extract valuable insights from data and build predictive models. Learn Python, Pandas, Scikit-learn, and more.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '16 Weeks',
    mentorIds: ['mentor3'],
    prerequisites: ['Basic Python programming', 'Understanding of basic statistics'],
    syllabus: [
      { week: 1, topic: 'Python for Data Science', content: 'Numpy, Pandas.'},
      { week: 2, topic: 'Data Visualization', content: 'Matplotlib, Seaborn.'},
      { week: 3, topic: 'Machine Learning Fundamentals', content: 'Supervised and Unsupervised Learning.'},
      { week: 4, topic: 'Model Evaluation', content: 'Metrics, Cross-validation.'},
    ]
  },
  {
    id: 'ux-design',
    title: 'UX Design Fundamentals',
    description: 'Learn the principles of user experience design, from research to prototyping.',
    longDescription: 'Understand user needs, create wireframes and prototypes, and conduct usability testing. This course focuses on creating user-centered digital products.',
    imageUrl: 'https://placehold.co/600x400.png',
    category: 'Design',
    level: 'Beginner',
    duration: '8 Weeks',
    mentorIds: ['mentor1'],
    prerequisites: [],
    syllabus: [
      { week: 1, topic: 'Introduction to UX Design', content: 'Principles, User Research.'},
      { week: 2, topic: 'User Personas and Journey Mapping', content: 'Understanding your users.'},
      { week: 3, topic: 'Wireframing and Prototyping', content: 'Low-fidelity and High-fidelity.'},
      { week: 4, topic: 'Usability Testing', content: 'Gathering feedback.'},
    ]
  },
];

export const mockFaqItems: FAQItem[] = [
  {
    id: 'faq1',
    question: 'What are the prerequisites for the courses?',
    answer: 'Prerequisites vary by course. Basic computer literacy is generally expected. Specific programming or mathematical knowledge requirements are listed on individual course pages.',
  },
  {
    id: 'faq2',
    question: 'Can I get a refund if I am not satisfied?',
    answer: 'We offer a 7-day money-back guarantee for all our courses. Please refer to our Terms of Service for more details on the refund policy.',
  },
  {
    id: 'faq3',
    question: 'How are the courses delivered?',
    answer: 'Our courses are delivered through a mix of pre-recorded video lectures, live interactive sessions with mentors, hands-on projects, and community forums for peer learning.',
  },
  {
    id: 'faq4',
    question: 'Is there any certification upon completion?',
    answer: 'Yes, upon successful completion of a course, including all assignments and projects, you will receive a certificate of completion from Academia.',
  },
];

// Helper function to find a course by ID, including sub-courses
export const findCourseById = (id: string): Course | undefined => {
  for (const course of mockCourses) {
    if (course.id === id) {
      return course;
    }
    if (course.subCourses) {
      for (const subCourse of course.subCourses) {
        if (subCourse.id === id) {
          return subCourse;
        }
      }
    }
  }
  return undefined;
};
