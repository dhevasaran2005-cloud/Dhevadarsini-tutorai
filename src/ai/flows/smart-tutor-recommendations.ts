'use server';

/**
 * @fileOverview Provides smart tutor recommendations based on a student's learning history and preferences.
 *
 * - getTutorRecommendations - A function that returns a list of recommended tutors.
 * - TutorRecommendationsInput - The input type for the getTutorRecommendations function.
 * - TutorRecommendationsOutput - The return type for the getTutorRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TutorRecommendationsInputSchema = z.object({
  studentLearningHistory: z
    .string()
    .describe('The learning history of the student.'),
  studentPreferences: z.string().describe('The preferences of the student.'),
});
export type TutorRecommendationsInput = z.infer<
  typeof TutorRecommendationsInputSchema
>;

const TutorRecommendationsOutputSchema = z.object({
  recommendedTutors: z
    .array(z.string())
    .describe('A list of recommended tutors based on the student data.'),
});
export type TutorRecommendationsOutput = z.infer<
  typeof TutorRecommendationsOutputSchema
>;

export async function getTutorRecommendations(
  input: TutorRecommendationsInput
): Promise<TutorRecommendationsOutput> {
  return tutorRecommendationsFlow(input);
}

const tutorRecommendationsPrompt = ai.definePrompt({
  name: 'tutorRecommendationsPrompt',
  input: {schema: TutorRecommendationsInputSchema},
  output: {schema: TutorRecommendationsOutputSchema},
  prompt: `You are an AI tutor recommendation system. A student has the following learning history: {{{studentLearningHistory}}}. The student also has the following preferences: {{{studentPreferences}}}. Based on this information, recommend a list of tutors that would be a good fit for the student. The tutors should be a list of names, one name per line.`,
});

const tutorRecommendationsFlow = ai.defineFlow(
  {
    name: 'tutorRecommendationsFlow',
    inputSchema: TutorRecommendationsInputSchema,
    outputSchema: TutorRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await tutorRecommendationsPrompt(input);
    return output!;
  }
);
