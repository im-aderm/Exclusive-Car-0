
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

const expenses = [
    { id: 'exp1', date: '2024-08-15', category: 'Maintenance', description: 'Oil change for Tesla Model S', amount: 150.00, car: 'Tesla Model S' },
    { id: 'exp2', date: '2024-08-14', category: 'Marketing', description: 'Social media ad campaign', amount: 500.00, car: '-' },
    { id: 'exp3', date: '2024-08-12', category: 'Cleaning', description: 'Full detail for Jeep Wrangler', amount: 75.50, car: 'Jeep Wrangler' },
    { id: 'exp4', date: '2024-08-10', category: 'Fuel', description: 'Gas for Ford Mustang', amount: 65.20, car: 'Ford Mustang' },
]

export default function ExpensesPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex justify-between items-start">
        <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Expenses
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
            Track and manage all your business expenses.
            </p>
        </div>
        <Button>
            <PlusCircle className="mr-2" />
            Add Expense
        </Button>
      </header>
       <Card>
        <CardHeader>
            <CardTitle>Expense Log</CardTitle>
            <CardDescription>A record of all logged expenses.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Associated Car</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {expenses.map(expense => (
                        <TableRow key={expense.id}>
                            <TableCell>{expense.date}</TableCell>
                            <TableCell>{expense.category}</TableCell>
                            <TableCell className="font-medium">{expense.description}</TableCell>
                            <TableCell>{expense.car}</TableCell>
                            <TableCell className="text-right font-semibold">${expense.amount.toFixed(2)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
       </Card>
    </div>
  );
}
