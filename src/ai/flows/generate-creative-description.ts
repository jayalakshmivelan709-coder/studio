'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating creative descriptions and beverage pairings for edible candle designs.
 *
 * The flow takes candle design parameters as input and uses the Gemini API to generate a description and pairing suggestion.
 *
 * @file        src/ai/flows/generate-creative-description.ts
 * @exports   generateCreativeDescription - The main function to trigger the flow.
 * @exports   GenerateCreativeDescriptionInput - The input type for the flow.
 * @exports   GenerateCreativeDescriptionOutput - The output type for the flow.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateCreativeDescriptionInputSchema = z.object({
  shape: z.string().describe('The shape of the candle.'),
  flavor: z.string().describe('The flavor of the candle.'),
  color: z.string().describe('The color of the candle (hex code).'),
  wick: z.string().describe('The type of wick used in the candle.'),
  toppings: z.array(z.string()).describe('An array of toppings on the candle.'),
});

export type GenerateCreativeDescriptionInput = z.infer<
  typeof GenerateCreativeDescriptionInputSchema
>;

const GenerateCreativeDescriptionOutputSchema = z.object({
  description: z.string().describe('A creative description of the candle.'),
  pairing: z.string().describe('A suggested beverage pairing for the candle.'),
});

export type GenerateCreativeDescriptionOutput = z.infer<
  typeof GenerateCreativeDescriptionOutputSchema
>;

const creativeDescriptionPrompt = ai.definePrompt({
  name: 'creativeDescriptionPrompt',
  input: { schema: GenerateCreativeDescriptionInputSchema },
  output: { schema: GenerateCreativeDescriptionOutputSchema },
  prompt: `Act as a world-class dessert sommelier and gourmet food writer. Provide an elegant, decadent, and enticing description and beverage pairing for the following edible candle design.

Design Parameters:
Shape: {{{shape}}}
Flavor: {{{flavor}}}
Color: {{{color}}}
Wick: {{{wick}}}
Toppings: {{#if toppings}}{{#each toppings}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{else}}None{{/if}}

Respond in JSON format with two keys: "description" (under 50 words) and "pairing" (a suggested beverage).
`,
});

const generateCreativeDescriptionFlow = ai.defineFlow(
  {
    name: 'generateCreativeDescriptionFlow',
    inputSchema: GenerateCreativeDescriptionInputSchema,
    outputSchema: GenerateCreativeDescriptionOutputSchema,
  },
  async input => {
    const { output } = await creativeDescriptionPrompt(input);
    return output!;
  }
);

export async function generateCreativeDescription(
  input: GenerateCreativeDescriptionInput
): Promise<GenerateCreativeDescriptionOutput> {
  return generateCreativeDescriptionFlow(input);
}
