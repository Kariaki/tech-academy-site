'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Course } from '@/lib/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, BarChart3, ArrowRight } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  animationDelay?: string;
}

export function CourseCard({ course, animationDelay }: CourseCardProps) {
  return (
    <Card
      className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out flex flex-col h-full animate-subtle-entrance group hover:-translate-y-2 hover:scale-[1.02] p-3 rounded-xl"
      style={{ animationDelay: animationDelay || '0s' }}
    >
      <CardHeader className="p-0 relative overflow-hidden rounded-lg">
        <Link href={`/courses/${course.id}`} aria-label={`View details for ${course.title}`}>
          <div className="aspect-video w-full relative overflow-hidden rounded-lg p-2">
            <Image
              src={course.imageUrl || 'https://placehold.co/600x400.png'}
              alt={`Cover image for ${course.title}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="education technology"
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg font-headline mb-2 leading-tight">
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
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild variant="outline" className="self-start rounded-none">
          <Link href={`/courses/${course.id}`}>
            Learn More
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
