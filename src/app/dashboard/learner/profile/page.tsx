'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from '@/components/ui/separator';
import { Edit3 } from 'lucide-react';

// Mock user data - replace with actual data fetching and state management
const initialUserData = {
  firstName: "Alex",
  lastName: "Learner",
  email: "alex.learner@example.com",
  phoneNumber: "123-456-7890",
  bio: "Passionate about technology and lifelong learning. Excited to expand my skills in software development.",
  avatarUrl: "https://placehold.co/128x128.png",
};

export default function LearnerProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState(initialUserData);
  const [formData, setFormData] = useState(initialUserData);

  // Avoid hydration mismatch by setting initial form data on client
  useEffect(() => {
    setFormData(initialUserData);
    setUserData(initialUserData);
  }, []);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserData(formData); // Update displayed data
    setIsEditing(false);
    // Here you would typically send data to an API
    console.log("Profile updated:", formData);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between items-start">
        <div>
          <CardTitle className="font-headline text-2xl">My Profile</CardTitle>
          <CardDescription>Manage your personal information and preferences.</CardDescription>
        </div>
        <Button variant="outline" size="icon" onClick={() => setIsEditing(!isEditing)} className="shrink-0">
          <Edit3 className="h-4 w-4" />
          <span className="sr-only">{isEditing ? "Cancel Edit" : "Edit Profile"}</span>
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center md:flex-row md:items-start gap-6">
          <Avatar className="h-24 w-24 md:h-32 md:w-32">
            <AvatarImage src={userData.avatarUrl} alt={`${userData.firstName} ${userData.lastName}`} data-ai-hint="professional portrait"/>
            <AvatarFallback>{userData.firstName?.[0]}{userData.lastName?.[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-grow text-center md:text-left">
            <h2 className="text-2xl font-semibold text-foreground">{userData.firstName} {userData.lastName}</h2>
            <p className="text-muted-foreground">{userData.email}</p>
            {userData.phoneNumber && <p className="text-sm text-muted-foreground">{userData.phoneNumber}</p>}
            <p className="text-sm text-foreground/80 mt-2">{userData.bio}</p>
          </div>
        </div>

        <Separator />

        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} />
              </div>
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input id="phoneNumber" name="phoneNumber" type="tel" value={formData.phoneNumber} onChange={handleInputChange} />
            </div>
            <div>
              <Label htmlFor="bio">Bio</Label>
              <textarea
                id="bio"
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows={3}
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            {/* Add Avatar URL input if needed for editing */}
            {/* <div>
              <Label htmlFor="avatarUrl">Avatar URL</Label>
              <Input id="avatarUrl" name="avatarUrl" value={formData.avatarUrl} onChange={handleInputChange} />
            </div> */}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => { setIsEditing(false); setFormData(userData);}}>Cancel</Button>
              <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">Save Changes</Button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <p className="text-muted-foreground text-sm">Click the edit button to update your profile.</p>
            {/* Display static info if needed, but it's already shown above */}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
