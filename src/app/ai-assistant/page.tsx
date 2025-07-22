import { AiAssistantForm } from "@/components/ai-assistant-form";

export default function AiAssistantPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          AI Booking Assistant
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Describe your needs in plain English, and our AI will find the perfect car for you.
        </p>
      </header>
      <AiAssistantForm />
    </div>
  );
}
