'use server';

/**
 * @fileOverview A flow for querying the AI assistant about the platform's features.
 *
 * - aiAssistantQuery - A function that handles the AI assistant query process.
 * - AiAssistantQueryInput - The input type for the aiAssistantQuery function.
 * - AiAssistantQueryOutput - The return type for the aiAssistantQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAssistantQueryInputSchema = z.object({
  query: z.string().describe('The user query about the platform features.'),
});
export type AiAssistantQueryInput = z.infer<typeof AiAssistantQueryInputSchema>;

const AiAssistantQueryOutputSchema = z.object({
  response: z.string().describe('The AI assistant response to the query.'),
});
export type AiAssistantQueryOutput = z.infer<typeof AiAssistantQueryOutputSchema>;

export async function aiAssistantQuery(input: AiAssistantQueryInput): Promise<AiAssistantQueryOutput> {
  return aiAssistantQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAssistantQueryPrompt',
  input: {schema: AiAssistantQueryInputSchema},
  output: {schema: AiAssistantQueryOutputSchema},
  prompt: `You are a helpful AI assistant for a school management platform called Campus Companion.

  A user is asking for assistance with the platform's features. Provide a clear and informative response to help the user understand and use the platform effectively.

  User Query: {{{query}}} `,
});

const aiAssistantQueryFlow = ai.defineFlow(
  {
    name: 'aiAssistantQueryFlow',
    inputSchema: AiAssistantQueryInputSchema,
    outputSchema: AiAssistantQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
