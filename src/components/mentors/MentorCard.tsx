'use client';

import type { Mentor } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface MentorCardProps {
  mentor: Mentor;
}

export function MentorCard({ mentor }: MentorCardProps) {
  return (
    <div className="flex flex-col items-center text-center p-6 rounded-lg transition-all duration-300 ease-in-out hover:-translate-y-2 hover:scale-[1.02]">
      <Avatar className="w-32 h-32 mb-4 border-2 border-primary/20">
        <AvatarImage src={mentor.photoUrl} alt={`Photo of ${mentor.name}`} data-ai-hint="professional portrait" />
        <AvatarFallback>{mentor.name.substring(0, 2)}</AvatarFallback>
      </Avatar>
      <h3 className="text-xl font-headline font-semibold mb-1 text-foreground">{mentor.name}</h3>
      <p className="text-sm text-accent font-medium mb-3">{mentor.specialization}</p>
      <p className="text-sm text-foreground/70 text-center flex-grow">
        {mentor.bio || 'No biography available.'}
      </p>
    </div>
  );
}
