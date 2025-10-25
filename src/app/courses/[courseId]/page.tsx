
import { mockCourses, findCourseById, mockMentors } from '@/lib/data';
import type { Course, Mentor } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, BarChart3, BookOpen, CheckCircle, UserCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";


interface CourseDetailsPageProps {
  params: {
    courseId: string;
  };
}

export async function generateStaticParams() {
  return mockCourses.map(course => ({
    courseId: course.id,
  }));
}

export async function generateMetadata({ params }: CourseDetailsPageProps) {
  const course = findCourseById(params.courseId);
  if (!course) {
    return {
      title: 'Course Not Found - Baseten Africa',
    };
  }
  return {
    title: `${course.title} - Baseten Africa`,
    description: course.description,
  };
}

export default function CourseDetailsPage({ params }: CourseDetailsPageProps) {
  const course = findCourseById(params.courseId);

  if (!course) {
    return (
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold mb-4">Course Not Found</h1>
        <p className="text-muted-foreground">
          Sorry, we couldn't find the course you're looking for.
        </p>
        <Button asChild className="mt-6">
          <Link href="/courses">Back to Courses</Link>
        </Button>
      </div>
    );
  }

  // Robustly get course mentors, handling cases where mentorIds might be undefined or empty.
  const courseMentors: Mentor[] = (course.mentorIds ?? [])
    .map(id => mockMentors.find(m => m.id === id))
    .filter((mentor): mentor is Mentor => !!mentor);

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-16 space-y-12">
      {/* Course Header */}
      <section className="space-y-6">
        <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-lg">
          <Image
            src={course.imageUrl || 'https://placehold.co/1200x400.png'}
            alt={`Image for ${course.title}`}
            fill
            priority
            className="object-cover"
            data-ai-hint="educational course cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6 md:p-8">
            {course.category && <Badge variant="secondary" className="mb-2 bg-accent text-accent-foreground">{course.category}</Badge>}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-headline font-bold text-white">
              {course.title}
            </h1>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          {course.duration && (
            <div className="flex items-center gap-2 p-3 bg-card rounded-md shadow-sm">
              <Clock className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium">Duration</p>
                <p className="text-muted-foreground">{course.duration}</p>
              </div>
            </div>
          )}
          {course.level && (
            <div className="flex items-center gap-2 p-3 bg-card rounded-md shadow-sm">
              <BarChart3 className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium">Level</p>
                <p className="text-muted-foreground">{course.level}</p>
              </div>
            </div>
          )}

           <div className="flex items-center gap-2 p-3 bg-card rounded-md shadow-sm">
              <BookOpen className="h-5 w-5 text-accent" />
              <div>
                <p className="font-medium">Format</p>
                <p className="text-muted-foreground">Online, Self-paced</p>
              </div>
            </div>
        </div>
      </section>

      {/* Main Content Area: About, Syllabus, Mentors, Prerequisites */}
      <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
        <div className="lg:col-span-2 space-y-8">
          {/* About the course */}
          <section>
            <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">About this course</h2>
            <p className="text-foreground/80 leading-relaxed">
              {course.longDescription || course.description}
            </p>
          </section>

          {/* Prerequisites */}
          {course.prerequisites && course.prerequisites.length > 0 && (
            <section>
              <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">Prerequisites</h2>
              <ul className="list-none space-y-2 pl-0">
                {course.prerequisites.map((prereq, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{prereq}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Requirements */}
          {course.requirements && course.requirements.length > 0 && (
            <section>
              <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">Requirements</h2>
              <ul className="list-none space-y-2 pl-0">
                {course.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 shrink-0" />
                    <span className="text-foreground/80">{requirement}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {/* Syllabus / Course Content */}
          {course.syllabus && course.syllabus.length > 0 && (
            <section>
              <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">What You'll Learn (Syllabus)</h2>
              <Accordion type="single" collapsible className="w-full">
                {course.syllabus.map((item, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="hover:no-underline text-foreground hover:text-accent">
                      Week {item.week}: {item.topic}
                    </AccordionTrigger>
                    <AccordionContent className="text-foreground/80">
                      {item.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          )}
        </div>

        {/* Sidebar Area: Mentors, Register Button */}
        <aside className="space-y-8 lg:mt-0">
          
          {courseMentors.length > 0 && (
            <section className="bg-card p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-headline font-semibold mb-4 text-foreground flex items-center">
                <UserCircle className="h-6 w-6 mr-2 text-primary" />
                Mentors
              </h3>
              <ul className="space-y-4">
                {courseMentors.map(mentor => (
                  <li key={mentor.id} className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={mentor.photoUrl} alt={mentor.name} data-ai-hint="professional portrait" />
                      <AvatarFallback>{mentor.name.substring(0,2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-foreground">{mentor.name}</p>
                      <p className="text-xs text-muted-foreground">{mentor.specialization}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
          
          <div className="bg-card p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-headline font-semibold mb-4 text-foreground">Ready to Start?</h3>
            <Button size="lg" className="w-full" asChild>
              <Link href={`/register?courseNameDisplay=${encodeURIComponent(course.title)}&courseNameToRegister=${encodeURIComponent(course.category || course.id)}`}>Enroll Now</Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
