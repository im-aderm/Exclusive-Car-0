"use client";

import { useState } from 'react';
import { analyzeBookingRequest, AnalyzeBookingRequestOutput, AnalyzeBookingRequestInput } from '@/ai/flows/analyze-booking-request';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Loader2, Sparkles } from 'lucide-react';

export function AiAssistantForm() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeBookingRequestOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await analyzeBookingRequest({ message });
      setResult(res);
    } catch (err) {
      console.error(err);
      setError('An error occurred while fetching suggestions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const exampleQueries = [
    "I need an SUV in Denver for a week for a family trip next month.",
    "Looking for a convertible in Miami for the weekend, something sporty.",
    "Find me a cheap, fuel-efficient car in NYC from Aug 1st to Aug 5th.",
  ];

  const handleExampleClick = (query: string) => {
    setMessage(query);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Describe your ideal rental</CardTitle>
        <CardDescription>
          For example: &quot;I need a large SUV in San Francisco for 5 people from July 10th to July 17th.&quot;
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <Textarea
            placeholder="Type your message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            disabled={loading}
          />
          <div className="flex flex-wrap gap-2">
            {exampleQueries.map((q) => (
              <Button key={q} type="button" variant="outline" size="sm" onClick={() => handleExampleClick(q)} disabled={loading}>{q}</Button>
            ))}
          </div>
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Get Suggestions
              </>
            )}
          </Button>
        </form>

        {error && (
          <Alert variant="destructive" className="mt-6">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {result && (
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-2">AI Suggestions</h3>
            <p className="text-muted-foreground mb-4">{result.confirmationMessage}</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {result.suggestedVehicles.map((vehicle, index) => (
                <Card key={index} className="bg-secondary">
                  <CardHeader>
                    <CardTitle>{vehicle.vehicleType}</CardTitle>
                    <CardDescription>{vehicle.location}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm"><strong>Available:</strong> {vehicle.availabilityStartDate} to {vehicle.availabilityEndDate}</p>
                    <p className="text-lg font-bold mt-2">${vehicle.approximatePrice} <span className="text-sm font-normal">approx.</span></p>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Book This Vehicle</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
