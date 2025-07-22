
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export default function LongTermRentalsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Long-Term & Business Rentals
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Flexible solutions for your extended travel needs or corporate fleet requirements.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Service Details</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">This feature is currently under development. Soon, you will be able to manage monthly rentals and corporate accounts directly through our platform. Benefits will include:</p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" /> Discounted monthly rates</li>
            <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" /> Flexible vehicle swapping</li>
            <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" /> Dedicated account management</li>
            <li className="flex items-center gap-2"><Check className="h-5 w-5 text-primary" /> Consolidated billing</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
