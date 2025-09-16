
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from '@/hooks/use-toast';
import { LogIn } from 'lucide-react';
import { useUser } from '@/context/UserContext';

export function LoginForm() {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const { toast } = useToast();
  const { login } = useUser();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(`Attempting to log in as ${role} with email: ${email}`);

    if (email.toLowerCase() === 'admin@campus.edu' && password === 'admin123') {
        login({ name: 'Admin User', role: 'admin', enrolledCourseIds: [] });
        toast({ title: "Success!", description: "Redirecting to Admin Dashboard..." });
        router.push('/admin/dashboard');
        return;
    }

    switch (role) {
      case 'student':
        login({ name: 'Jane Doe', role: 'student', enrolledCourseIds: ['1', '3'] });
        toast({ title: "Success!", description: "Redirecting to Student Portal..." });
        router.push('/student/profile'); 
        break;
      case 'teacher':
        login({ name: 'Dr. Turing', role: 'teacher', enrolledCourseIds: [] });
        toast({ title: "Success!", description: "Redirecting to Teacher Dashboard..." });
        router.push('/teacher/dashboard');
        break;
      default:
        toast({
          title: "Login Failed",
          description: "Invalid role selected.",
          variant: "destructive",
        });
    }
  };

  return (
    <div className="flex justify-center items-center py-12">
      <Card className="w-full max-w-md shadow-xl">
        <form onSubmit={handleLogin}>
          <CardHeader>
            <CardTitle className="font-headline text-3xl flex items-center gap-2">
              <LogIn className="h-8 w-8 text-primary" /> Member Login
            </CardTitle>
            <CardDescription>
              Select your role and enter your credentials to access your portal.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Select Your Role</Label>
              <RadioGroup defaultValue="student" value={role} onValueChange={setRole}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="student" id="student" />
                  <Label htmlFor="student">Student</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="teacher" id="teacher" />
                  <Label htmlFor="teacher">Teacher</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="e.g., user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col">
            <Button type="submit" className="w-full">
              Login
            </Button>
            <p className="text-xs text-muted-foreground mt-4">
              Use <code className="bg-muted px-1 rounded-sm">admin@campus.edu</code> and password <code className="bg-muted px-1 rounded-sm">admin123</code> to access the Admin portal. Any other credentials will work for student/teacher roles.
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
