'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Course } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, BarChart3 } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  animationDelay?: string;
}

export function CourseCard({ course, animationDelay }: CourseCardProps) {
  return (
    <Card 
      className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out flex flex-col h-full animate-subtle-entrance"
      style={{ animationDelay: animationDelay || '0s' }}
    >
      <CardHeader className="p-0 relative">
        <Link href={`/courses/${course.id}`} aria-label={`View details for ${course.title}`}>
          <div className="aspect-video w-full relative">
            <Image
              src={course.imageUrl || 'https://placehold.co/600x400.png'}
              alt={`Cover image for ${course.title}`}
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="education technology"
            />
          </div>
        </Link>
        {course.category && (
          <Badge variant="secondary" className="absolute top-2 right-2 bg-accent text-accent-foreground">
            {course.category}
          </Badge>
        )}
      </CardHeader>
      <CardContent className="p-4 md:p-6 flex-grow">
        <CardTitle className="text-xl lg:text-2xl font-headline mb-2 leading-tight">
          <Link href={`/courses/${course.id}`} className="hover:text-accent transition-colors">
            {course.title}
          </Link>
        </CardTitle>
        <CardDescription className="text-sm text-foreground/70 mb-4 line-clamp-3">
          {course.description}
        </CardDescription>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground">
          {course.duration && (
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {course.duration}
            </span>
          )}
          {course.level && (
            <span className="flex items-center gap-1">
              <BarChart3 className="h-3.5 w-3.5" /> {course.level}
            </span>
          )}
          {course.subCourses && course.subCourses.length > 0 && (
             <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> {course.subCourses.length} Sub-courses
            </span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 md:p-6 pt-0">
        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link href={`/courses/${course.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
