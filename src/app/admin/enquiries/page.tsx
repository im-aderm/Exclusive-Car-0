
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const enquiries = [
    { id: 'enq1', name: 'Alice Johnson', email: 'alice@example.com', subject: 'Question about long term rentals', status: 'Pending', received: '2 hours ago' },
    { id: 'enq2', name: 'Bob Williams', email: 'bob@example.com', subject: 'Corporate booking inquiry', status: 'Converted', received: '1 day ago' },
    { id: 'enq3', name: 'Charlie Brown', email: 'charlie@example.com', subject: 'Problem with payment', status: 'Pending', received: '3 days ago' },
    { id: 'enq4', name: 'Diana Miller', email: 'diana@example.com', subject: 'Feedback on my last rental', status: 'Ignored', received: '1 week ago' },
]

export default function EnquiriesPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Enquiries
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Manage messages from the contact form.
        </p>
      </header>
       <Card>
        <CardHeader>
            <CardTitle>Inbox</CardTitle>
            <CardDescription>You have {enquiries.filter(e => e.status === 'Pending').length} pending enquiries.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Customer</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Received</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {enquiries.map(enquiry => (
                        <TableRow key={enquiry.id}>
                            <TableCell>
                                <div className="font-medium">{enquiry.name}</div>
                                <div className="text-sm text-muted-foreground">{enquiry.email}</div>
                            </TableCell>
                            <TableCell>{enquiry.subject}</TableCell>
                            <TableCell>
                                <Badge variant={
                                    enquiry.status === 'Pending' ? 'default' :
                                    enquiry.status === 'Converted' ? 'secondary' : 'outline'
                                }>{enquiry.status}</Badge>
                            </TableCell>
                            <TableCell>{enquiry.received}</TableCell>
                            <TableCell className="text-right">
                                <Button variant="outline" size="sm">View Details</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
       </Card>
    </div>
  );
}
