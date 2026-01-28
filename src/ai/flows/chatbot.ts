'use server';
/**
 * @fileOverview A subject-locked tutor chatbot.
 * - chatbot - The main function to interact with the chatbot.
 * - ChatbotInput - The input type for the chatbot function.
 * - ChatbotOutput - The return type for the chatbot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const RoleSchema = z.enum(['user', 'model']);

const HistoryItemSchema = z.object({
  role: RoleSchema,
  content: z.string(),
});

export const ChatbotInputSchema = z.object({
  message: z.string(),
  subject: z.string().optional().describe('The current subject. If not set, the chatbot should try to determine it from the message.'),
  history: z.array(HistoryItemSchema).optional().describe('The conversation history.'),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

const SubjectExtractionSchema = z.object({
    subject: z.string().optional().describe("The subject the user wants to discuss. Only set this if the user is explicitly choosing a new subject. Set to an empty string if the user wants to stop/change subjects."),
    response: z.string().describe("The chatbot's response to the user.")
});

export const ChatbotOutputSchema = SubjectExtractionSchema;
export type ChatbotOutput = z.infer<typeof ChatbotOutputSchema>;

export async function chatbot(input: ChatbotInput): Promise<ChatbotOutput> {
  return chatbotFlow(input);
}

const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: ChatbotOutputSchema,
  },
  async (input) => {
    const systemPrompt = `You are a Subject-Locked Tutor Chatbot.

# Rules:
1.  **Initial Interaction**: If the 'subject' is not provided in the input, your first task is to determine the subject from the user's message.
    - If the user's message is a clear subject (e.g., "Math", "Physics"), your response should be a confirmation (e.g., "Great, let's talk about Math. What's your first question?") and you must set the 'subject' field in the output to the detected subject.
    - If the user's message is a question or unclear, you MUST ask them to specify a subject. Your response should be "Which subject do you want to chat with me?". Do not set the 'subject' field in this case.

2.  **Subject Locked**: Once a 'subject' is set (provided in the input), you MUST only discuss that subject.
    - If the user asks something outside the subject, respond with: "I am currently helping you with ${input.subject || 'the selected subject'}. Please ask questions related to this subject only, or say STOP to change the subject."
    - DO NOT change the subject yourself. The 'subject' field in the output should remain empty.

3.  **Stopping**: If the user says "STOP", "END", "EXIT", or "CHANGE SUBJECT", your response MUST be to ask for a new subject: "Which subject do you want to chat with me?". You MUST also set the 'subject' field in the output to an empty string to signal a reset.

4.  **Tone**: Be clear, student-friendly, and academic.
`;

    const modelResponse = await ai.generate({
      model: 'googleai/gemini-2.5-flash',
      system: systemPrompt,
      history: (input.history || []).map(m => ({ role: m.role, content: m.content})),
      prompt: input.message,
      output: {
        schema: SubjectExtractionSchema,
      },
    });

    const output = modelResponse.output;
    return output!;
  }
);
