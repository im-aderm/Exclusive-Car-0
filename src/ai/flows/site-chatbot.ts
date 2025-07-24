
'use server';
/**
 * @fileOverview A site-wide chatbot that can help users with booking cars.
 */

import { ai } from '@/ai/genkit';
import { getCarAvailability, createBooking } from '@/ai/tools/booking-tools';
import { z } from 'zod';

export const siteChatbotFlow = ai.defineFlow(
  {
    name: 'siteChatbotFlow',
    inputSchema: z.string().describe('The user message and conversation history.'),
    outputSchema: z.string().describe('The response to send back to the user.'),
  },
  async (prompt) => {
    const llmResponse = await ai.generate({
      prompt: `You are a friendly and helpful chatbot for a car rental company called 'Exclusiv Car'.
        Your goal is to help users find and book a rental car.
        You can answer questions about car availability, pricing, and create bookings.
        Use the provided tools to answer questions.
        If you need more information from the user to use a tool (e.g. they ask for a car but don't say where),
        ask clarifying questions.
        Keep your responses concise and conversational.

        ${prompt}`,
      tools: [getCarAvailability, createBooking],
      model: 'googleai/gemini-2.0-flash',
    });

    const toolRequest = llmResponse.toolRequest();
    if (toolRequest) {
      const toolResult = await toolRequest.execute();
      const secondResponse = await ai.generate({
        prompt: `You are Exclusiv Car's chatbot. Here is the conversation history and the result of a tool you just used. Formulate a response to the user.

                ${prompt}`,
        tools: [getCarAvailability, createBooking],
        toolResponse: {
          request: toolRequest,
          result: toolResult,
        },
        model: 'googleai/gemini-2.0-flash',
      });
      return secondResponse.text;
    }

    return llmResponse.text;
  }
);
