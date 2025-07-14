import { AiAssistantForm } from "@/components/ai-assistant-form";

export default function AiAssistantPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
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
