// src/ai/flows/generate-board-member-bio.ts
'use server';
/**
 * @fileOverview Generates a board member bio based on the provided name, position, and optional image.
 *
 * - generateBoardMemberBio - A function that handles the board member bio generation process.
 * - GenerateBoardMemberBioInput - The input type for the generateBoardMemberBio function.
 * - GenerateBoardMemberBioOutput - The return type for the generateBoardMemberBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const GenerateBoardMemberBioInputSchema = z.object({
  name: z.string().describe('The name of the board member.'),
  position: z.string().describe('The position of the board member.'),
  photoDataUri: z
    .string()
    .describe(
      "A photo of the board member, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    )
    .optional(),
});
export type GenerateBoardMemberBioInput = z.infer<typeof GenerateBoardMemberBioInputSchema>;

const GenerateBoardMemberBioOutputSchema = z.object({
  bio: z.string().describe('The generated biography of the board member.'),
});
export type GenerateBoardMemberBioOutput = z.infer<typeof GenerateBoardMemberBioOutputSchema>;

export async function generateBoardMemberBio(input: GenerateBoardMemberBioInput): Promise<GenerateBoardMemberBioOutput> {
  return generateBoardMemberBioFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBoardMemberBioPrompt',
  input: {schema: GenerateBoardMemberBioInputSchema},
  output: {schema: GenerateBoardMemberBioOutputSchema},
  prompt: `You are a professional biography writer specializing in creating engaging and informative biographies for board members. Given the board member's name, position, and optionally an image, generate a biography of approximately 150-200 words.

Name: {{{name}}}
Position: {{{position}}}
{{#if photoDataUri}}
Photo: {{media url=photoDataUri}}
{{/if}}

Write a compelling biography that highlights their experience, expertise, and contributions to the company.  Focus on making the biography sound professional and engaging.
`,
});

const generateBoardMemberBioFlow = ai.defineFlow(
  {
    name: 'generateBoardMemberBioFlow',
    inputSchema: GenerateBoardMemberBioInputSchema,
    outputSchema: GenerateBoardMemberBioOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
