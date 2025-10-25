
import type { Course, Mentor, FAQItem } from './types';

export const mockMentors: Mentor[] = [
  {
    id: 'mentor1',
    name: 'Dr. Evelyn Reed',
    photoUrl: 'https://placehold.co/500x500.png',
    specialization: 'Frontend Development, UI/UX Design',
    bio: 'Evelyn is a seasoned frontend developer and UI/UX expert with over 10 years of experience in building intuitive and engaging web applications. She is passionate about mentoring aspiring developers.'
  },
  {
    id: 'mentor2',
    name: 'Marcus Chen',
    photoUrl: 'https://placehold.co/500x500.png',
    specialization: 'Backend Engineering, Cloud Architecture',
    bio: 'Marcus is a backend architect specializing in scalable cloud solutions. He has a knack for breaking down complex systems into understandable concepts for his students.'
  },
  {
    id: 'mentor3',
    name: 'Aisha Khan',
    photoUrl: 'https://placehold.co/500x500.png',
    specialization: 'Software Testing, Machine Learning',
    bio: 'Aisha is a data scientist with a passion for uncovering insights from data. She enjoys guiding students through the fascinating world of machine learning and AI.'
  },
];

export const mockCourses: Course[] = [
  {
    id: 'swe',
    title: 'Software Engineering Foundations',
    description: 'A comprehensive introduction to software engineering principles and practices.',
    longDescription: 'This meta-course covers the full spectrum of software development, preparing you for a career in tech. You will learn about different specializations and choose your path.',
    imageUrl: '/images/software-engineering-asset.jpg',
    category: 'Coding & Software Development',
    level: 'Beginner',
    duration: '12 Weeks',
    mentorIds: ['mentor1', 'mentor2'],
    requirements: ['A mobile phone', 'Internet connection', '3-5 hours of study time per day', 'A laptop or desktop computer'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Learn to build modern, responsive user interfaces with HTML, CSS, and JavaScript frameworks.',
    longDescription: 'This course dives deep into the world of frontend development, teaching you how to create beautiful and interactive web applications. You will master the core technologies of the web and learn to use modern frameworks to build complex user interfaces.',
    imageUrl: '/images/web-development.webp',
    category: 'Web Development (Frontend & Backend)',
    level: 'Beginner',
    duration: '8 Weeks',
    mentorIds: ['mentor1'],
    requirements: ['A mobile phone', 'Internet connection', '3-5 hours of study time per day', 'A laptop or desktop computer'],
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
    longDescription: 'In this course, you will learn how to build the "brains" of a web application. We will cover everything from server-side logic and database design to API development and deployment. By the end, you will be able to build robust and scalable web services.',
    imageUrl: '/images/backend-development.jpg',
    category: 'Web Development (Frontend & Backend)',
    level: 'Intermediate',
    duration: '10 Weeks',
    mentorIds: ['mentor2'],
    requirements: ['A mobile phone', 'Internet connection', '3-5 hours of study time per day', 'A laptop or desktop computer'],
    prerequisites: ['Basic programming knowledge (e.g., Python or JavaScript)'],
    syllabus: [
      {
        week: 1,
        topic: 'Foundations of Backend Development & Python Basics',
        content: 'Understand the role of backend development in web architecture (client-server model). Get an overview of HTTP, REST, APIs, and databases. Learn why Python is a popular choice for backend development. Cover Python basics: variables, data types, control structures, functions, loops, and conditionals. Learn about common data structures: lists, dictionaries, sets, and tuples. Practice file handling and exception handling in Python.'
      },
      {
        week: 2,
        topic: 'Virtual Environments, Package Management & Mini Project',
        content: 'Learn how to create and manage virtual environments using venv and package management with pip. Understand the importance of requirements.txt. Get an overview of popular Python libraries used in backend development. Complete a mini-project: build a CLI-based note-taking or task manager app to solidify your Python basics.'
      },
      {
        week: 3,
        topic: 'Web Servers with Flask & Database Introduction',
        content: 'Start building web applications with Flask. Learn how to set up a Flask project, handle routing and URL patterns. Work with templating using Jinja2 and handle static files and form submissions. Get an introduction to databases, including SQL and popular options like SQLite and PostgreSQL.'
      },
      {
        week: 4,
        topic: 'Working with Databases in Flask',
        content: 'Deep dive into database interactions with Flask. Learn to use SQLAlchemy for Object-Relational Mapping (ORM) and perform basic CRUD (Create, Read, Update, Delete) operations within your Flask application. Optionally, get an introduction to database migrations with Alembic.'
      },
      {
        week: 5,
        topic: 'RESTful APIs with Flask & Authentication Basics',
        content: 'Learn to design and build RESTful APIs using Flask. Understand how to handle JSON requests and responses. Use Postman for testing your API endpoints. Get an introduction to authentication methods like JWT or Token-based authentication. Start a project to build a simple blog API with user authentication.'
      },
      {
        week: 6,
        topic: 'Advanced Backend Concepts: Authentication, Security & Testing',
        content: 'Implement advanced user authentication and security features. Learn about password hashing with bcrypt and build user registration and login flows. Understand session management and working with JWT tokens. Learn to handle CORS and secure your APIs. Get introduced to testing and debugging: writing unit tests using frameworks like pytest or unittest, testing API endpoints, and effective debugging and logging.'
      },
      {
        week: 7,
        topic: 'Asynchronous Tasks, Background Jobs & Deployment Basics',
        content: 'Explore handling asynchronous tasks and running background jobs (optional introduction to Celery + Redis). Learn about deploying Flask applications. Understand environment variables and configuration. Get a conceptual overview of using Gunicorn + Nginx and explore deploying to platforms like Heroku, Render, or Railway. Get an introduction to CI/CD with GitHub Actions. Work on a project to build a RESTful API for a task manager with authentication, CRUD operations, testing, and deployment.'
      },
    ]
  },
  {
    id: 'mobile-dev',
    title: 'Mobile Development',
    description: 'Build native and cross-platform mobile applications for iOS and Android using Flutter.',
    longDescription: 'This course teaches you how to build beautiful and high-performance mobile apps for both iOS and Android from a single codebase using Flutter. You will learn about Dart, Flutter widgets, state management, and how to publish your app to the app stores.',
    imageUrl: '/images/mobile-development.avif',
    category: 'Mobile App Development',
    level: 'Intermediate',
    duration: '12 Weeks',
    mentorIds: ['mentor1', 'mentor3'],
    requirements: ['A laptop or desktop computer (Mac recommended for iOS)', 'Internet connection'],
    prerequisites: ['Basic programming knowledge (e.g., JavaScript or Dart)'],
    syllabus: [
      { week: 1, topic: 'Introduction to Dart and Flutter', content: 'Dart fundamentals (variables, types, functions, control flow). Setting up your Flutter environment. Understanding the Flutter project structure and the "everything is a widget" concept.' },
      { week: 2, topic: 'Building Layouts and Basic Widgets', content: 'Stateless vs. Stateful widgets. Core UI widgets: Text, Row, Column, Container, Scaffold. Building static user interfaces with a widget tree.' },
      { week: 3, topic: 'State Management Fundamentals', content: 'Managing state in Flutter. Using setState for local state. Introduction to state management solutions like Provider or Riverpod for sharing state across the app.' },
      { week: 4, topic: 'Navigation and Routing', content: 'Implementing navigation between screens using Navigator. Passing data between routes. Using named routes for cleaner navigation logic.' },
      { week: 5, topic: 'Working with APIs and JSON', content: 'Making HTTP requests to fetch data from a REST API. Parsing JSON data into Dart objects. Displaying data from an API in your UI.' },
      { week: 6, topic: 'Forms and User Input', content: 'Building forms with TextFields, Checkboxes, and Buttons. Form validation and handling user input. Managing form state.' },
      { week: 7, topic: 'Local Data Persistence', content: 'Storing data locally on the device using shared_preferences for simple key-value data. Introduction to SQLite for more complex relational data storage.' },
      { week: 8, topic: 'Advanced UI and Animations', content: 'Creating custom animations with AnimatedContainer and other animation widgets. Using themes to style your application consistently. Building responsive layouts for different screen sizes.' },
      { week: 9, topic: 'Firebase Integration', content: 'Integrating Firebase for backend services. Implementing user authentication with Firebase Auth. Using Firestore for a real-time cloud database.' },
      { week: 10, topic: 'Testing Your Flutter App', content: 'Introduction to testing in Flutter: unit tests for logic, widget tests for UI components, and integration tests for end-to-end flows.' },
      { week: 11, topic: 'Final Project - Part 1', content: 'Planning and starting your capstone project. Applying all learned concepts to build a complete mobile application from scratch.' },
      { week: 12, topic: 'Final Project - Part 2 & Deployment', content: 'Completing and polishing your final project. Preparing your app for release. Building and deploying to the Google Play Store and Apple App Store.' },
    ]
  },
  {
    id: 'software-testing',
    title: 'Software Testing',
    description: 'Master the principles and practices of software testing, from manual to automation.',
    longDescription: 'Software testing is a crucial part of the software development lifecycle, ensuring that applications function correctly, reliably, and securely. This course provides a comprehensive introduction to the world of software testing, covering fundamental concepts, methodologies, and techniques. You will learn how to identify and report defects, design effective test cases, and understand the role of testing in delivering high-quality software.',
    imageUrl: '/images/software-testing-asset.jpg',
    category: 'Testing & Quality Assurance',
    level: 'Intermediate',
    duration: '10 Weeks',
    mentorIds: ['mentor3'],
    requirements: ['A mobile phone', 'Internet connection', '3-5 hours of study time per day', 'A laptop or desktop computer is recommended but not strictly required for the first 4-6 months'],
    prerequisites: ['No prior programming knowledge required, although basic computer literacy is recommended.'],
    syllabus: [{
      week: 1,
      topic: 'Foundations of QA',
      content: 'Introduction to Quality Assurance (QA), Software Development Life Cycle (SDLC), QA in Agile vs Waterfall methodologies, and the key roles of a QA Engineer. Begin learning Manual Testing Basics, including different types of testing (Functional, Regression, Smoke, Sanity, UI/UX) and Test Case Concepts (writing test cases and scenarios, positive vs negative testing). Understand Bug Reporting, including severity vs priority, bug lifecycle, and tracking. Get introduced to tools like Google Sheets/Excel for test cases and bug tracking tools (Jira, Trello). Complete a mini-project to test a simple web app and report 5 bugs.'
    }, {
      week: 2,
      topic: 'API Testing (Manual) and Browser Testing',
      content: 'Dive into Manual API Testing. Learn what an API is, understand JSON, HTTP methods, and status codes. Practice using Postman for GET, POST, PUT, and DELETE requests, and write basic tests with JavaScript assertions. Work with Postman Collections and Environments and practice testing RESTful APIs. Also cover Browser Testing, including cross-browser testing, responsive design testing, and using browser DevTools for testing. As a project idea, test a public API (e.g., JSONPlaceholder or OpenWeather) using Postman and create a report of endpoints, test data, and bugs.'
    }, {
      week: 3,
      topic: 'Introduction to Test Automation',
      content: 'Understand the concept of Test Automation, its benefits, and limitations. Get an introduction to Test Automation with Selenium or Playwright. Learn about Locators (XPath, CSS Selectors) and begin writing test scripts in Python, JavaScript, or Java. Practice automating tasks like login and form submissions, and implement assertions and test validations.'
    }, {
      week: 4,
      topic: 'Automation Frameworks and CI Integration',
      content: 'Explore Test Frameworks like Pytest (Python), Mocha (JavaScript), or JUnit (Java). Learn the Page Object Model (POM) design pattern and understand setup and teardown procedures. Generate test reports (HTML, Allure) and learn how to integrate tests with Continuous Integration (CI) tools like GitHub Actions or Jenkins. The project idea for this phase is to automate test cases for a login and dashboard flow for a demo web app.'
    }, {
      week: 5,
      topic: 'Advanced Testing Concepts and Final Project',
      content: 'Cover Bonus Topics such as Mobile Testing (Appium basics), introductions to Security and Performance Testing, Load Testing with JMeter or k6, and Exploratory Testing. Prepare for your career with guidance on creating a QA Resume and practicing Interview Questions. Begin working on your Final Capstone Project, which is an end-to-end QA project on a sample web app, involving manual testing documentation, API tests with Postman, and automation of key flows. Submit a report, test scripts, and an optional video demo.'
  }
]
  },
  {
    id: 'ux-design',
    title: 'UX Design Fundamentals',
    description: 'Learn the principles of user experience design, from research to prototyping.',
    longDescription: 'Understand user needs, create wireframes and prototypes, and conduct usability testing. This course focuses on creating user-centered digital products.',
    imageUrl: '/images/ui-ux-design-asset.png',
    category: 'Design (UI/UX)',
    level: 'Beginner',
    duration: '8 Weeks',
    mentorIds: ['mentor1'],
    requirements: ['A mobile phone', 'Internet connection', '3-5 hours of study time per day', 'A laptop or desktop computer'],
    prerequisites: [],
    syllabus: [
 {
 week: 1,
 topic: 'Introduction to UX and Design Thinking',
 content: 'Delve into the core concepts of User Experience (UX). Understand the key differences between UX, UI, and Graphic Design. Explore the comprehensive design process: Empathize, Define, Ideate, Prototype, and Test. Learn the critical importance of a user-centered approach in design.'
 },
 {
 week: 2,
 topic: 'Design Principles & Visual Basics',
 content: 'Master fundamental design principles including color theory, typography, alignment, and spacing. Explore design psychology and accessibility considerations. Analyze examples of effective and ineffective UX/UI designs and apply heuristics and usability principles for evaluation.'
 },
 {
 week: 3,
 topic: 'User Research & Personas',
 content: 'Learn advanced techniques for conducting user research, including in-depth user interviews, designing effective surveys, and conducting observational research. Develop skills in creating detailed user personas and mapping complex user journeys to identify pain points.'
 },
 {
 week: 5,
 topic: 'Wireframing and Prototyping',
 content: 'Explore the nuances between low-fidelity and high-fidelity wireframes. Gain hands-on experience building interactive prototypes using industry-standard tools like Figma. Understand how to effectively work with grids and layout systems and implement feedback loops for iterative design.'
 },
 {
 week: 6,
 topic: 'UI Design Fundamentals and Design Systems',
 content: 'Deep dive into designing various UI components, including buttons, cards, modals, and forms. Learn the process of creating and maintaining a comprehensive design system. Master responsive design principles and mobile-first thinking, and ensure your designs meet WCAG accessibility standards.'
 },
 {
 week: 7,
 topic: 'Usability Testing & Feedback',
 content: 'Understand different types of usability testing, including moderated and unmoderated sessions. Learn how to measure key metrics like success rate, time on task, and user satisfaction. Explore tools like Maze, Lookback, and Useberry, and effectively refine designs based on real user feedback.'
 },
 {
 week: 8,
 topic: 'Design Handoff & Collaboration',
 content: 'Learn essential handoff tools and techniques, such as using Figma Inspect and Zeplin. Develop strong collaboration skills for working effectively with developers. Understand how to write clear and concise design documentation and implement version control in your design workflow.'
 },
 {
 week: 9,
 topic: 'Optional: Intro to Design Engineering and Final Project',
 content: 'Explore the emerging role of a Design Engineer and how to bridge the gap between design and code. Get introduced to tools like Storybook, Framer, and CodeSandbox, and learn basic HTML/CSS concepts relevant to designers. Begin working on your final capstone project.'
 },
 {
 week: 10,
 topic: 'Final Project Work and Review',
 content: 'Dedicate time to completing your final end-to-end UX/UI project. Present your project and receive feedback and review key course concepts.'
 }],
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

// Helper function to find a course by ID
export const findCourseById = (id: string): Course | undefined => {
  return mockCourses.find(course => course.id === id);
};
