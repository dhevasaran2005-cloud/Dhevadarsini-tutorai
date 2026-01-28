import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star } from 'lucide-react';
import type { Tutor } from '@/lib/data';
import { Button } from './ui/button';

interface TutorCardProps {
  tutor: Tutor;
}

export default function TutorCard({ tutor }: TutorCardProps) {
  return (
    <Link href={`/tutors/${tutor.id}`} className="group">
      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={tutor.imageUrl}
              alt={tutor.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover"
              data-ai-hint="person portrait"
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <Badge variant="secondary" className="mb-2">{tutor.subject}</Badge>
          <CardTitle className="font-headline text-xl mb-1">{tutor.name}</CardTitle>
          <div className="flex items-center text-sm text-muted-foreground">
            <Star className="w-4 h-4 mr-1 fill-accent-yellow text-accent-yellow" />
            <span>{tutor.rating.toFixed(1)}</span>
            <span className="mx-1">·</span>
            <span>{tutor.reviews.length} reviews</span>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex justify-between items-center">
            <p className="text-lg font-bold text-primary">${tutor.price}<span className="text-sm font-normal text-muted-foreground">/hr</span></p>
            <Button variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                View Profile
            </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
