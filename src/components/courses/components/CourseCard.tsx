'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Course } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, BarChart3 } from 'lucide-react';

interface CourseCardProps {
  course: Course;
  animationDelay?: string;
}

export function CourseCard({ course, animationDelay }: CourseCardProps) {
  return (
    <Card 
      className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out flex flex-col animate-subtle-entrance group hover:-translate-y-2 hover:scale-110 border-transparent hover:border-primary/20"
      style={{ animationDelay: animationDelay || '0s' }}
    >
      <Link href={`/courses/${course.id}`} aria-label={`View details for ${course.title}`} className="flex flex-col flex-grow h-full">
        <CardHeader className="p-0 relative">
          <div className="aspect-video w-full relative overflow-hidden">
            <Image
              src={course.imageUrl || 'https://placehold.co/600x400.png'}
              alt={`Cover image for ${course.title}`}
              fill
              className="object-cover transition-transform duration-300"
              data-ai-hint="education technology"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          </div>
          {course.category && (
            <Badge variant="secondary" className="absolute top-3 right-3 bg-accent text-accent-foreground shadow-md">
              {course.category}
            </Badge>
          )}
        </CardHeader>
        <CardContent className="p-4 flex flex-col flex-grow">
          <CardTitle className="text-lg font-headline mb-4 leading-tight group-hover:text-accent transition-colors">
            {course.title}
          </CardTitle>
          
          <div className="space-y-2 text-xs text-muted-foreground mt-auto">
            {course.duration && (
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> {course.duration}
              </span>
            )}
            {course.level && (
              <span className="flex items-center gap-1.5">
                <BarChart3 className="h-3.5 w-3.5" /> {course.level}
              </span>
            )}
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
