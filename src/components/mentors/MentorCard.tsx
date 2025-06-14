'use client';

import Image from 'next/image';
import type { Mentor } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';

interface MentorCardProps {
  mentor: Mentor;
}

export function MentorCard({ mentor }: MentorCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="aspect-[4/3] relative w-full">
          <Image
            src={mentor.photoUrl}
            alt={`Photo of ${mentor.name}`}
            layout="fill"
            objectFit="cover"
            data-ai-hint="professional portrait"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-xl font-headline mb-1">{mentor.name}</CardTitle>
        <p className="text-sm text-accent font-medium">{mentor.specialization}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              View Bio
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">{mentor.name}</DialogTitle>
              <DialogDescription className="text-accent pt-1">{mentor.specialization}</DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-foreground/80">
                {mentor.bio || 'No biography available.'}
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
