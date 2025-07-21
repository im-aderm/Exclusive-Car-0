
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { LifeBuoy } from "lucide-react";

export default function ClientSupportPage() {
  return (
    <div className="flex flex-col gap-8">
       <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Help & Support
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Get help with your bookings or account.
        </p>
      </header>
       <Card className="text-center">
        <CardHeader>
            <div className="mx-auto bg-muted rounded-full p-4 w-fit">
                <LifeBuoy className="w-8 h-8 text-muted-foreground" />
            </div>
        </CardHeader>
        <CardContent>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription className="mt-2">
                A dedicated support center is on its way to help you with any issues.
            </CardDescription>
        </CardContent>
       </Card>
    </div>
  );
}
