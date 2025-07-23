
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Mail, Lock, User, Smartphone, Loader2, Chrome } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Form, FormControl, FormField, FormItem, FormMessage } from './ui/form';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const signupSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

const signinSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(1, { message: "Password cannot be empty." }),
});

type SignupValues = z.infer<typeof signupSchema>;
type SigninValues = z.infer<typeof signinSchema>;

export function AuthForm({ mode: initialMode = 'signin' }: { mode?: 'signin' | 'signup' }) {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const signupForm = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", phone: "", password: "", confirmPassword: "" }
  });

  const signinForm = useForm<SigninValues>({
    resolver: zodResolver(signinSchema),
    defaultValues: { email: "", password: "" }
  });

  const handleSignup = async (values: SignupValues) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: values.name });

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: values.name,
        email: values.email,
        phone: values.phone,
        role: 'user',
        createdAt: new Date(),
      });

      toast({ title: "Account Created!", description: "Welcome to Exclusiv Car. Redirecting..." });
      router.push("/");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Signup Failed", description: error.message || "An unexpected error occurred." });
    } finally {
      setLoading(false);
    }
  };

  const handleSignin = async (values: SigninValues) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      toast({ title: "Login Successful", description: "Welcome back! Redirecting..." });
      router.push("/");
    } catch (error: any) {
      toast({ variant: "destructive", title: "Login Failed", description: error.message || "Invalid email or password." });
    } finally {
      setLoading(false);
    }
  };
  
  const form = mode === 'signup' ? signupForm : signinForm;
  const onSubmit = mode === 'signup' ? handleSignup : handleSignin;

  const PasswordInput = ({ field, ...props }: { field: any, placeholder: string }) => (
    <div className="relative">
      <Input
        type={showPassword ? "text" : "password"}
        {...field}
        {...props}
        disabled={loading}
        className="pl-10 pr-10 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:scale-[1.02] focus:ring-2 focus:ring-offset-0 focus:ring-white/50 focus:border-white/50 transition-all duration-300 ease-in-out"
      />
      <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-white/50 hover:text-white" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>
        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
      </Button>
    </div>
  );

  return (
    <Card className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-semibold text-white">
          {mode === 'signup' ? 'Create an Account' : 'Welcome Back'}
        </CardTitle>
        <CardDescription className="text-white/70">
          {mode === 'signup' ? 'Join us to start your journey.' : 'Log in to access your account.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit as any)} className="space-y-4">
            {mode === 'signup' && (
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem>
                  <Label className="text-white/70">Full Name</Label>
                   <div className="relative mt-1">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                    <Input {...field} placeholder="John Doe" disabled={loading} className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:scale-[1.02] focus:ring-2 focus:ring-offset-0 focus:ring-white/50 focus:border-white/50 transition-all duration-300 ease-in-out" />
                   </div>
                  <FormMessage className="text-primary" />
                </FormItem>
              )} />
            )}

            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <Label className="text-white/70">Email Address</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                  <Input {...field} placeholder="you@example.com" disabled={loading} className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:scale-[1.02] focus:ring-2 focus:ring-offset-0 focus:ring-white/50 focus:border-white/50 transition-all duration-300 ease-in-out" />
                </div>
                <FormMessage className="text-primary" />
              </FormItem>
            )} />
            
            {mode === 'signup' && (
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                  <Label className="text-white/70">Phone Number</Label>
                   <div className="relative mt-1">
                    <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                    <Input {...field} placeholder="+1 234 567 890" disabled={loading} className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:scale-[1.02] focus:ring-2 focus:ring-offset-0 focus:ring-white/50 focus:border-white/50 transition-all duration-300 ease-in-out" />
                   </div>
                  <FormMessage className="text-primary" />
                </FormItem>
              )} />
            )}

            <FormField control={form.control} name="password" render={({ field }) => (
              <FormItem>
                <Label className="text-white/70">Password</Label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                  <PasswordInput field={field} placeholder="••••••••" />
                </div>
                <FormMessage className="text-primary" />
              </FormItem>
            )} />

            {mode === 'signup' && (
              <FormField control={form.control} name="confirmPassword" render={({ field }) => (
                <FormItem>
                  <Label className="text-white/70">Confirm Password</Label>
                  <div className="relative mt-1">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
                    <PasswordInput field={field} placeholder="••••••••" />
                  </div>
                  <FormMessage className="text-primary" />
                </FormItem>
              )} />
            )}

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 transition-opacity font-semibold" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {mode === 'signup' ? 'Create Account' : 'Sign In'}
            </Button>
          </form>
        </Form>
        
        <div className="py-2">
          <div className="relative">
            <div className="absolute inset-0 flex items-center"><Separator className="bg-white/20" /></div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-white/70" style={{background: 'rgb(30 30 40 / 0.5)'}}>Or</span>
            </div>
          </div>
        </div>

        <Button variant="outline" className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20" disabled={loading}>
          <Chrome className="mr-2 h-5 w-5" /> Continue with Google
        </Button>

      </CardContent>
      <CardFooter className="flex justify-center text-sm pt-4">
        <p className="text-white/70">
          {mode === 'signin' ? "Don't have an account?" : "Already have an account?"}
          {' '}
          <Button variant="link" className="p-0 font-medium text-primary hover:text-primary/80" onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}>
            {mode === 'signin' ? 'Sign Up' : 'Sign In'}
          </Button>
        </p>
      </CardFooter>
    </Card>
  );
}
