
"use client"

import * as React from "react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
    const [isMaintenance, setIsMaintenance] = React.useState(false);
    const [message, setMessage] = React.useState("Our website is currently undergoing scheduled maintenance. We should be back shortly. Thank you for your patience.");
    const { toast } = useToast();

    const handleSaveChanges = () => {
        // In a real application, you would save these settings to your backend/database.
        console.log("Saving settings:", { isMaintenance, message });
        toast({
            title: "Settings Saved",
            description: "Your changes have been successfully saved.",
        });
    }

  return (
    <div className="flex flex-col gap-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Settings
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Manage your platform's configuration and settings.
        </p>
      </header>
       <Card>
        <CardHeader>
            <CardTitle>General Settings</CardTitle>
            <CardDescription>Manage general platform settings.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                    <Label htmlFor="maintenance-mode" className="font-semibold">Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">
                        When enabled, your website will be offline for visitors.
                    </p>
                </div>
                <Switch 
                    id="maintenance-mode" 
                    checked={isMaintenance}
                    onCheckedChange={setIsMaintenance}
                />
            </div>
             {isMaintenance && (
                <div className="space-y-2">
                    <Label htmlFor="maintenance-message">Maintenance Message</Label>
                    <Textarea 
                        id="maintenance-message" 
                        placeholder="Enter the message to display to visitors..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={4}
                    />
                </div>
             )}
            <Button onClick={handleSaveChanges}>Save Changes</Button>
        </CardContent>
       </Card>
    </div>
  );
}
