"use client";

import { useState } from 'react';
import { useFormState } from 'react-dom';
import { getTutorRecommendations, TutorRecommendationsInput } from '@/ai/flows/smart-tutor-recommendations';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ThumbsUp, ThumbsDown, UserCheck, Loader2 } from 'lucide-react';

const initialState = {
  recommendedTutors: [],
};

export function RecommendationsForm() {
  const [state, formAction] = useFormState(getTutorRecommendations, initialState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<'good' | 'bad' | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);
    const formData = new FormData(event.currentTarget);
    formAction(formData);
  };
  
  // This is a bit of a workaround to know when the form action is done
  // In a real app you might use a more robust solution
  if (isSubmitting && state.recommendedTutors && state.recommendedTutors.length > 0) {
      setIsSubmitting(false);
  }
  
  const formIsEmpty = (e: React.FormEvent<HTMLFormElement>) => {
      const formData = new FormData(e.currentTarget);
      const studentLearningHistory = formData.get('studentLearningHistory') as string;
      const studentPreferences = formData.get('studentPreferences') as string;
      return !studentLearningHistory.trim() && !studentPreferences.trim();
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">Tell us what you need</CardTitle>
            <CardDescription>The more details you provide, the better our recommendations will be.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="studentLearningHistory">Learning History & Challenges</Label>
              <Textarea
                id="studentLearningHistory"
                name="studentLearningHistory"
                placeholder="e.g., 'I'm struggling with calculus, especially integration by parts. I did well in algebra but find abstract concepts difficult.'"
                rows={5}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="studentPreferences">Tutor Preferences</Label>
              <Textarea
                id="studentPreferences"
                name="studentPreferences"
                placeholder="e.g., 'I prefer a tutor who is patient and uses real-world examples. Availability on weekend afternoons would be great.'"
                rows={5}
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isSubmitting} className="w-full bg-accent-yellow text-accent-yellow-foreground hover:bg-accent-yellow/90">
                {isSubmitting ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                    </>
                ) : "Get Recommendations"}
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Your Recommended Tutors</CardTitle>
          <CardDescription>Here are some tutors we think would be a great fit for you.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          {isSubmitting ? (
             <div className="flex items-center justify-center h-full">
                <div className="text-center">
                    <Loader2 className="mx-auto h-12 w-12 text-primary animate-spin" />
                    <p className="mt-4 text-muted-foreground">Finding your perfect match...</p>
                </div>
             </div>
          ) : state.recommendedTutors && state.recommendedTutors.length > 0 ? (
            <div className="space-y-4">
              <ul className="space-y-3">
                {state.recommendedTutors.map((tutor: string, index: number) => (
                  <li key={index} className="flex items-center p-3 bg-secondary rounded-lg">
                    <UserCheck className="h-5 w-5 mr-3 text-primary" />
                    <span className="font-medium">{tutor}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-center text-muted-foreground">
                <p>Your recommendations will appear here.</p>
            </div>
          )}
        </CardContent>
        {state.recommendedTutors && state.recommendedTutors.length > 0 && (
             <CardFooter className="flex-col items-start gap-4 border-t pt-6">
                <p className="text-sm text-muted-foreground">Was this recommendation helpful?</p>
                <div className="flex gap-2">
                    <Button variant={feedback === 'good' ? 'default' : 'outline'} size="sm" onClick={() => setFeedback('good')}>
                        <ThumbsUp className="mr-2 h-4 w-4"/> Yes
                    </Button>
                    <Button variant={feedback === 'bad' ? 'destructive' : 'outline'} size="sm" onClick={() => setFeedback('bad')}>
                        <ThumbsDown className="mr-2 h-4 w-4"/> No
                    </Button>
                </div>
             </CardFooter>
        )}
      </Card>
    </div>
  );
}
