import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function AdminSettingsPage() {
  // Mock settings state - in a real app, this would come from a DB or config
  const mockSettings = {
    platformName: "Baseten Africa",
    supportEmail: "support@basetenafrica.example.com",
    enableNewRegistrations: true,
    maintenanceMode: false,
    defaultCohortPrefix: "BA",
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Platform Settings</CardTitle>
          <CardDescription>Configure general settings for the Baseten Africa platform.</CardDescription>
        </CardHeader>
      </Card>

      <form className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-lg">General Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="platformName">Platform Name</Label>
              <Input id="platformName" defaultValue={mockSettings.platformName} />
            </div>
            <div>
              <Label htmlFor="supportEmail">Support Email</Label>
              <Input id="supportEmail" type="email" defaultValue={mockSettings.supportEmail} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-lg">User & Enrollment Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label htmlFor="enableNewRegistrations" className="font-medium">Enable New Registrations</Label>
                <p className="text-sm text-muted-foreground">Allow new users to sign up for the platform.</p>
              </div>
              <Switch id="enableNewRegistrations" defaultChecked={mockSettings.enableNewRegistrations} />
            </div>
             <div>
              <Label htmlFor="defaultCohortPrefix">Default Cohort Prefix</Label>
              <Input id="defaultCohortPrefix" defaultValue={mockSettings.defaultCohortPrefix} />
              <p className="text-sm text-muted-foreground mt-1">Prefix used when auto-generating cohort names (e.g., BA-Fall2024).</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-lg">Maintenance Mode</CardTitle>
          </CardHeader>
          <CardContent>
             <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <Label htmlFor="maintenanceMode" className="font-medium">Enable Maintenance Mode</Label>
                  <p className="text-sm text-muted-foreground">Temporarily disable access to the platform for users.</p>
                </div>
              <Switch id="maintenanceMode" defaultChecked={mockSettings.maintenanceMode} />
            </div>
            <div>
              <Label htmlFor="maintenanceMessage" className="mt-4 block">Maintenance Message</Label>
              <textarea 
                id="maintenanceMessage" 
                rows={3} 
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="The platform is currently down for scheduled maintenance. We'll be back shortly!"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">Save Settings</Button>
        </div>
      </form>
    </div>
  );
}
