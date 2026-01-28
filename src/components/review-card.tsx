import { Star } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Review } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ReviewCardProps {
  review: Review;
}

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? 'text-accent-yellow fill-accent-yellow' : 'text-muted-foreground/50'}`}
        />
      ))}
    </div>
  );
};

export default function ReviewCard({ review }: ReviewCardProps) {
  const imagePlaceholder = PlaceHolderImages.find(p => p.id === review.avatarId);
  const avatarName = review.name.split(' ').map(n => n[0]).join('');

  return (
    <Card>
      <CardHeader className="flex-row items-center gap-4 pb-2">
        <Avatar>
           {imagePlaceholder && <AvatarImage src={imagePlaceholder.imageUrl} alt={review.name} data-ai-hint={imagePlaceholder.imageHint} />}
          <AvatarFallback>{avatarName}</AvatarFallback>
        </Avatar>
        <div className="flex-grow">
          <p className="font-semibold">{review.name}</p>
          <StarRating rating={review.rating} />
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{review.comment}</p>
      </CardContent>
    </Card>
  );
}
