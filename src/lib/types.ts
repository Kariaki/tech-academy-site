export interface Course {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  requirements?: string[];
  imageUrl?: string;
  category?: string;
  duration?: string;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites?: string[];
  subCourses?: Course[]; // For meta-courses
  mentorIds?: string[];
  syllabus?: { week: number; topic: string; content: string }[];
}

export interface Mentor {
  id: string;
  name: string;
  photoUrl: string;
  specialization: string;
  bio?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
}

export interface Student extends UserProfile {
  id: string;
  enrolledCourses: string[]; // Array of course IDs
  progress?: {
    [courseId: string]: {
      overallCompletion: number; // Percentage
      scores: { [assessmentId: string]: number }; // Quiz/Assignment scores
      assignmentsSubmitted: string[];
      quizzesTaken: string[];
    };
  };
  cohort?: string; // e.g., "Fall 2024"
  status?: 'active' | 'suspended';
}

export interface Report {
  id: string;
  reportingStudentId: string;
  reportedStudentId: string;
  courseId: string;
  cohort: string;
  reason: string;
  details?: string;
  timestamp: Date;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
}

export interface ContentItem { // For Quizzes/Assignments
  id: string;
  courseId: string;
  cohort: string;
  type: 'quiz' | 'assignment';
  title: string;
  description?: string;
  dueDate?: Date;
  fileUrl?: string; // For assignment submission or quiz details
  questions?: QuizQuestion[]; // For quizzes
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
}
