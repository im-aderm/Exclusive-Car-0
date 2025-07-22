
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// In a real app, this data would be fetched from Firestore
const vendors = [
    { id: 'vendor1', name: 'Car Enthusiast Garage', email: 'ceg@example.com', status: 'Pending', carCount: 1, joined: '2 hours ago' },
    { id: 'vendor2', name: 'Luxury Rides LLC', email: 'lr@example.com', status: 'Approved', carCount: 5, joined: '1 day ago' },
    { id: 'vendor3', name: 'Downtown Motors', email: 'dm@example.com', status: 'Rejected', carCount: 0, joined: '3 days ago' },
]

export default function VendorsPage() {
  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Vendor Management
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Approve, manage, and view all car vendors on the platform.
        </p>
      </header>
       <Card>
        <CardHeader>
            <CardTitle>Vendor Applications</CardTitle>
            <CardDescription>You have {vendors.filter(e => e.status === 'Pending').length} pending applications.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Vendor</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Cars Listed</TableHead>
                        <TableHead>Date Joined</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {vendors.map(vendor => (
                        <TableRow key={vendor.id}>
                            <TableCell>
                                <div className="font-medium">{vendor.name}</div>
                                <div className="text-sm text-muted-foreground">{vendor.email}</div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={
                                    vendor.status === 'Pending' ? 'default' :
                                    vendor.status === 'Approved' ? 'secondary' : 'destructive'
                                }>{vendor.status}</Badge>
                            </TableCell>
                            <TableCell>{vendor.carCount}</TableCell>
                            <TableCell>{vendor.joined}</TableCell>
                            <TableCell className="text-right">
                                {vendor.status === 'Pending' ? (
                                    <div className="flex gap-2 justify-end">
                                        <Button variant="outline" size="sm">Review</Button>
                                        <Button size="sm">Approve</Button>
                                    </div>
                                ) : (
                                    <Button variant="outline" size="sm">View Dashboard</Button>
                                )}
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
