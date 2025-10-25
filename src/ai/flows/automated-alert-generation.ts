'use server';

/**
 * @fileOverview This file defines a Genkit flow for automated alert generation based on system metrics and threat detection results.
 *
 * - generateAlert - A function that generates a system alert based on input data.
 * - AlertInput - The input type for the generateAlert function.
 * - AlertOutput - The return type for the generateAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const AlertInputSchema = z.object({
  systemMetrics: z.string().describe('Real-time system metrics in JSON format (CPU usage, request volume, error rates).'),
  threatDetectionResults: z.string().describe('Threat detection results in JSON format (\'Safe\' or \'Threat Detected\').'),
});
export type AlertInput = z.infer<typeof AlertInputSchema>;

// Define the output schema
const AlertOutputSchema = z.object({
  alertDescription: z.string().describe('A clear description of the potential risk or anomaly detected.'),
  suggestedActions: z.string().describe('Suggested actions to address the identified risk or anomaly.'),
});
export type AlertOutput = z.infer<typeof AlertOutputSchema>;

// Define the alert generation function
export async function generateAlert(input: AlertInput): Promise<AlertOutput> {
  return automatedAlertGenerationFlow(input);
}

// Define the prompt
const alertPrompt = ai.definePrompt({
  name: 'alertPrompt',
  input: {schema: AlertInputSchema},
  output: {schema: AlertOutputSchema},
  prompt: `You are an AI system designed to analyze system metrics and threat detection results and generate alerts for system administrators.

  Analyze the following system metrics and threat detection results to identify potential risks and anomalies. Provide a clear description of the potential risk and suggest actions to address it.

  System Metrics: {{{systemMetrics}}}
  Threat Detection Results: {{{threatDetectionResults}}}

  Alert Description:
  Suggested Actions:`,
});

// Define the flow
const automatedAlertGenerationFlow = ai.defineFlow(
  {
    name: 'automatedAlertGenerationFlow',
    inputSchema: AlertInputSchema,
    outputSchema: AlertOutputSchema,
  },
  async input => {
    const {output} = await alertPrompt(input);
    return output!;
  }
);
