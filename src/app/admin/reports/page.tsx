
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileDown } from "lucide-react";

const reports = [
    { name: 'Monthly Revenue Report (July 2024)', type: 'PDF', size: '2.3MB' },
    { name: 'Quarterly Expense Summary (Q2 2024)', type: 'CSV', size: '800KB' },
    { name: 'Car Utilization Report (YTD)', type: 'PDF', size: '5.1MB' },
    { name: 'Driver Performance Metrics (July 2024)', type: 'CSV', size: '1.2MB' },
]

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Reports
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Generate and download detailed reports for your records.
        </p>
      </header>
       <Card>
        <CardHeader>
            <CardTitle>Generated Reports</CardTitle>
            <CardDescription>Download previously generated reports or create a new one.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {reports.map((report) => (
                <div key={report.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                        <p className="font-medium">{report.name}</p>
                        <p className="text-sm text-muted-foreground">{report.type} &middot; {report.size}</p>
                    </div>
                    <Button variant="outline">
                        <FileDown className="mr-2" />
                        Download
                    </Button>
                </div>
            ))}
             <Button className="mt-4">Generate New Report</Button>
        </CardContent>
       </Card>
    </div>
  );
}
