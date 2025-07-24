
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-booking-request.ts';
import '@/ai/flows/payment-flow.ts';
import '@/ai/flows/whatsapp-booking-agent.ts';
import '@/ai/flows/site-chatbot.ts';
