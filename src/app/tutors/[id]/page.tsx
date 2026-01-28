"use client";

import { useState } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { tutors } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, BookCopy, CalendarDays, Award } from "lucide-react";
import ReviewCard from "@/components/review-card";
import BookingDialog from "@/components/booking-dialog";

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const tutor = tutors.find((t) => t.id === params.id);

  if (!tutor) {
    notFound();
  }

  const averageRating = tutor.reviews.length > 0
    ? tutor.reviews.reduce((acc, review) => acc + review.rating, 0) / tutor.reviews.length
    : 0;

  return (
    <>
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="md:grid md:grid-cols-3 md:gap-8">
          <div className="md:col-span-1 mb-6 md:mb-0">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
              <Image
                src={tutor.imageUrl}
                alt={tutor.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
                data-ai-hint="person portrait"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <Badge variant="secondary" className="mb-2 text-md">{tutor.subject}</Badge>
            <h1 className="font-headline text-4xl md:text-5xl font-bold">{tutor.name}</h1>
            <div className="flex items-center mt-2 text-lg">
              <Star className="w-5 h-5 mr-1.5 fill-accent-yellow text-accent-yellow" />
              <span className="font-bold">{averageRating.toFixed(1)}</span>
              <span className="text-muted-foreground ml-1.5">({tutor.reviews.length} reviews)</span>
            </div>
            <p className="mt-4 text-lg text-muted-foreground">{tutor.bio}</p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-secondary rounded-lg">
                    <BookCopy className="mx-auto h-8 w-8 text-primary" />
                    <p className="mt-2 font-semibold">Subject</p>
                    <p className="text-sm text-muted-foreground">{tutor.subject}</p>
                </div>
                <div className="p-4 bg-secondary rounded-lg">
                    <Award className="mx-auto h-8 w-8 text-primary" />
                    <p className="mt-2 font-semibold">Experience</p>
                    <p className="text-sm text-muted-foreground">{tutor.experience}</p>
                </div>
                 <div className="p-4 bg-secondary rounded-lg">
                    <CalendarDays className="mx-auto h-8 w-8 text-primary" />
                    <p className="mt-2 font-semibold">Availability</p>
                    <p className="text-sm text-muted-foreground">{tutor.availability.join(', ')}</p>
                </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Button 
                size="lg" 
                onClick={() => setIsBookingOpen(true)}
                className="w-full sm:w-auto bg-accent-yellow text-accent-yellow-foreground hover:bg-accent-yellow/90 shadow-lg"
              >
                Book a Session
              </Button>
              <p className="text-3xl font-bold text-primary">${tutor.price}<span className="text-lg font-normal text-muted-foreground">/hr</span></p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <h2 className="font-headline text-3xl font-bold mb-6">Student Reviews</h2>
          {tutor.reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutor.reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          ) : (
             <p className="text-muted-foreground">No reviews yet. Be the first to leave a review!</p>
          )}
        </div>
      </div>
      <BookingDialog
        tutor={tutor}
        open={isBookingOpen}
        onOpenChange={setIsBookingOpen}
      />
    </>
  );
}

// Generate static paths for all tutors
export async function generateStaticParams() {
    return tutors.map((tutor) => ({
        id: tutor.id,
    }));
}
