
"use client";

import { useAuth } from "@/hooks/use-auth";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function VendorDashboardPage() {
    const { userProfile, loading } = useAuth();
    const router = useRouter();

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

    if (!userProfile) {
        router.push('/login');
        return null;
    }

    if (userProfile.role !== 'vendor' && userProfile.role !== 'vendor_pending_approval') {
         return (
             <div className="container mx-auto py-12 text-center">
                <h1 className="text-2xl font-bold">Access Denied</h1>
                <p>You do not have permission to view this page.</p>
             </div>
         )
    }
    
    if(userProfile.role === 'vendor_pending_approval') {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 flex justify-center items-center">
                <Card className="w-full max-w-lg text-center">
                     <CardHeader>
                        <div className="mx-auto bg-yellow-100 dark:bg-yellow-900/50 rounded-full p-4 w-fit">
                            <AlertCircle className="w-8 h-8 text-yellow-500" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle>Application Pending</CardTitle>
                        <CardDescription className="mt-2 max-w-md mx-auto">
                            Thank you for submitting your application! Our team is currently reviewing it. You will receive an email notification once the review process is complete. This usually takes 1-2 business days.
                        </CardDescription>
                         <Button asChild className="mt-6">
                            <Link href="/">Back to Homepage</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

  return (
    <div>
        <h1>Welcome to your Vendor Dashboard, {userProfile.name}</h1>
        <p>Full dashboard coming soon...</p>
    </div>
  );
}
