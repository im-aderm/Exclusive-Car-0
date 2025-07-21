
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";

export default function ClientSavedCarsPage() {
  return (
    <div className="flex flex-col gap-8">
       <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Saved Cars
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Your favorite cars, all in one place.
        </p>
      </header>
       <Card className="text-center">
        <CardHeader>
            <div className="mx-auto bg-muted rounded-full p-4 w-fit">
                <Heart className="w-8 h-8 text-muted-foreground" />
            </div>
        </CardHeader>
        <CardContent>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription className="mt-2">
                You'll soon be able to save your favorite cars and view them here for easy booking.
            </CardDescription>
        </CardContent>
       </Card>
    </div>
  );
}
