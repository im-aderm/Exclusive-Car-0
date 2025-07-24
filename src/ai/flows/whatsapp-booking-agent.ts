'use server';
/**
 * @fileOverview A WhatsApp booking agent that can check availability and book cars.
 */

import { ai } from '@/ai/genkit';
import { getCarAvailability, createBooking } from '@/ai/tools/booking-tools';
import { z } from 'zod';

export const whatsappBookingAgentFlow = ai.defineFlow(
  {
    name: 'whatsappBookingAgentFlow',
    inputSchema: z.string().describe('The user message from WhatsApp.'),
    outputSchema: z.string().describe('The response to send back to the user.'),
  },
  async (message) => {
    const llmResponse = await ai.generate({
      prompt: `You are a friendly and helpful WhatsApp booking assistant for Exclusiv Car.
        Your goal is to help the user find and book a rental car.
        You can ask clarifying questions.
        If the user provides all the necessary information (car type, location, start date, end date), use the available tools to check availability and create a booking.
        Always confirm with the user before finalizing a booking.

        User message: ${message}`,
      tools: [getCarAvailability, createBooking],
      model: 'googleai/gemini-2.0-flash',
    });

    const toolResponse = llmResponse.toolRequest();

    if (toolResponse) {
        const toolResult = await toolResponse.execute();
        const llmResponse2 = await ai.generate({
            prompt: `You are a friendly and helpful WhatsApp booking assistant for Exclusiv Car.
                Your goal is to help the user find and book a rental car.
                You can ask clarifying questions.
                If the user provides all the necessary information (car type, location, start date, end date), use the available tools to check availability and create a booking.
                Always confirm with the user before finalizing a booking.
        
                User message: ${message}`,
            tools: [getCarAvailability, createBooking],
            toolResponse: {
                request: toolResponse,
                result: toolResult,
            },
            model: 'googleai/gemini-2.0-flash',
        });
        return llmResponse2.text;
    }


    return llmResponse.text;
  }
);
