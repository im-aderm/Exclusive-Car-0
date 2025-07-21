
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function ClientInvoicesPage() {
  return (
    <div className="flex flex-col gap-8">
       <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Invoices
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Review and download your payment invoices.
        </p>
      </header>
       <Card className="text-center">
        <CardHeader>
            <div className="mx-auto bg-muted rounded-full p-4 w-fit">
                <FileText className="w-8 h-8 text-muted-foreground" />
            </div>
        </CardHeader>
        <CardContent>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription className="mt-2">
                This feature is under development. You'll soon be able to access all your invoices here.
            </CardDescription>
        </CardContent>
       </Card>
    </div>
  );
}
