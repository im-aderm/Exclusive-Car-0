
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
    {
        question: "What do I need to rent a car?",
        answer: "You need a valid driver's license, a credit card in your name, and must be at least 25 years old. Some locations may have additional requirements."
    },
    {
        question: "Can I add an additional driver?",
        answer: "Yes, you can add additional drivers to your rental. They must also meet the age and license requirements, and may be subject to an additional fee."
    },
    {
        question: "What is your cancellation policy?",
        answer: "You can cancel for free up to 48 hours before your pickup time. Cancellations within 48 hours may be subject to a fee. Please check the terms of your specific booking for details."
    },
    {
        question: "Do you offer long-term rentals?",
        answer: "Yes, we offer discounted rates for long-term rentals. Please visit our Services page or contact us directly for a custom quote."
    }
]

export default function FaqPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-3xl">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Find answers to common questions about renting with Exclusiv Car.
        </p>
      </header>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>
                    {faq.answer}
                </AccordionContent>
            </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
