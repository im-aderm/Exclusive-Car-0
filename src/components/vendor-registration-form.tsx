
"use client";

import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Mail, Lock, User, Smartphone, Loader2, Car, Calendar, DollarSign, Home, Check } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormMessage } from './ui/form';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Checkbox } from './ui/checkbox';
import Link from 'next/link';
import { LocationAutocomplete } from './location-autocomplete';

const personalInfoSchema = z.object({
  fullName: z.string().min(2, "Full name is required."),
  email: z.string().email("Invalid email address."),
  phone: z.string().min(10, "A valid phone number is required."),
  address: z.any().refine(val => val?.address, { message: "Address is required." }),
});

const vehicleDetailsSchema = z.object({
  carMake: z.string().min(2, "Car make is required."),
  carModel: z.string().min(2, "Car model is required."),
  carYear: z.coerce.number().min(2000, "Car must be year 2000 or newer."),
  pricePerDay: z.coerce.number().min(10, "Price must be at least $10/day."),
  pickupLocation: z.any().refine(val => val?.address, { message: "Pickup location is required." }),
});

const accountSetupSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters."),
  confirmPassword: z.string(),
  terms: z.boolean().refine(val => val === true, { message: "You must accept the terms and conditions." }),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

const formSchema = personalInfoSchema.merge(vehicleDetailsSchema).merge(accountSetupSchema);
type FormValues = z.infer<typeof formSchema>;

const steps = [
  { id: 1, title: "Personal Information", fields: ['fullName', 'email', 'phone', 'address'], schema: personalInfoSchema },
  { id: 2, title: "Vehicle Details", fields: ['carMake', 'carModel', 'carYear', 'pricePerDay', 'pickupLocation'], schema: vehicleDetailsSchema },
  { id: 3, title: "Account Setup", fields: ['password', 'confirmPassword', 'terms'], schema: accountSetupSchema },
];

export function VendorRegistrationForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  
  const methods = useForm<FormValues>({
    resolver: zodResolver(steps[currentStep].schema),
    mode: "onChange",
  });
  const { handleSubmit, trigger, getValues, control } = methods;

  const handleNextStep = async () => {
    const isValid = await trigger(steps[currentStep].fields as any);
    if (isValid) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: values.fullName });

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: values.fullName,
        email: values.email,
        phone: values.phone,
        address: values.address.address,
        role: 'vendor_pending_approval',
        createdAt: new Date(),
      });
      
      // In a real app, you'd create a `cars` subcollection or a top-level `cars` collection
      // and link it to the vendor. For this example, we'll store it on the vendor doc.
       await setDoc(doc(db, `users/${user.uid}/cars`, 'initial'), {
        make: values.carMake,
        model: values.carModel,
        year: values.carYear,
        pricePerDay: values.pricePerDay,
        pickupLocation: values.pickupLocation,
        status: 'pending_approval'
      });

      toast({ title: "Registration Submitted!", description: "Thank you! Your application is under review. We'll notify you upon approval." });
      router.push("/vendor/dashboard");

    } catch (error: any) {
      toast({ variant: "destructive", title: "Registration Failed", description: error.message || "An unexpected error occurred." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-2xl">
      <CardHeader>
        <CardTitle className="text-3xl font-semibold text-white text-center">
          Become a Vendor
        </CardTitle>
        <CardDescription className="text-white/70 text-center">
          Join our platform and start earning from your car.
        </CardDescription>
        <div className="flex justify-center pt-4">
            <div className="flex items-center gap-4">
                {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center gap-2">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center transition-colors ${index === currentStep ? 'bg-primary text-primary-foreground' : 'bg-white/20 text-white'}`}>
                           {index < currentStep ? <Check size={18} /> : step.id}
                        </div>
                        <span className={`hidden md:block ${index === currentStep ? 'text-white' : 'text-white/70'}`}>{step.title}</span>
                         {index < steps.length - 1 && <div className="hidden md:block h-0.5 w-12 bg-white/20"></div>}
                    </div>
                ))}
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                  <div className="space-y-4">
                    <FormField control={control} name="fullName" render={({ field }) => (
                        <FormItem><Label className="text-white/70">Full Name</Label><CustomInput {...field} placeholder="John Doe" icon={User} /></FormItem>
                    )} />
                     <FormField control={control} name="email" render={({ field }) => (
                        <FormItem><Label className="text-white/70">Email Address</Label><CustomInput {...field} placeholder="you@example.com" type="email" icon={Mail} /></FormItem>
                    )} />
                     <FormField control={control} name="phone" render={({ field }) => (
                        <FormItem><Label className="text-white/70">Phone Number</Label><CustomInput {...field} placeholder="+1 234 567 890" type="tel" icon={Smartphone} /></FormItem>
                    )} />
                    <FormField control={control} name="address" render={({ field }) => (
                        <FormItem>
                          <Label className="text-white/70">Full Address</Label>
                          <LocationAutocomplete onLocationSelect={field.onChange} placeholder="Search for your address..." />
                          <FormMessage className="text-primary" />
                        </FormItem>
                    )} />
                  </div>
                )}
                 {currentStep === 1 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <FormField control={control} name="carMake" render={({ field }) => (
                        <FormItem><Label className="text-white/70">Car Make</Label><CustomInput {...field} placeholder="e.g., Tesla" icon={Car} /></FormItem>
                    )} />
                     <FormField control={control} name="carModel" render={({ field }) => (
                        <FormItem><Label className="text-white/70">Car Model</Label><CustomInput {...field} placeholder="e.g., Model S" /></FormItem>
                    )} />
                     <FormField control={control} name="carYear" render={({ field }) => (
                        <FormItem><Label className="text-white/70">Year</Label><CustomInput {...field} placeholder="e.g., 2023" type="number" icon={Calendar} /></FormItem>
                    )} />
                     <FormField control={control} name="pricePerDay" render={({ field }) => (
                        <FormItem><Label className="text-white/70">Price per Day ($)</Label><CustomInput {...field} placeholder="e.g., 150" type="number" icon={DollarSign} /></FormItem>
                    )} />
                    <div className="md:col-span-2">
                      <FormField control={control} name="pickupLocation" render={({ field }) => (
                          <FormItem>
                            <Label className="text-white/70">Default Pickup Location</Label>
                            <LocationAutocomplete onLocationSelect={field.onChange} placeholder="Where is the car located?" />
                           <FormMessage className="text-primary" />
                          </FormItem>
                      )} />
                    </div>
                  </div>
                )}
                {currentStep === 2 && (
                    <div className="space-y-4">
                         <FormField control={control} name="password" render={({ field }) => (
                            <FormItem><Label className="text-white/70">Password</Label><CustomInput {...field} placeholder="••••••••" type="password" icon={Lock} /></FormItem>
                        )} />
                         <FormField control={control} name="confirmPassword" render={({ field }) => (
                            <FormItem><Label className="text-white/70">Confirm Password</Label><CustomInput {...field} placeholder="••••••••" type="password" icon={Lock} /></FormItem>
                        )} />
                        <FormField control={control} name="terms" render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-white/20 p-4">
                               <FormControl>
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} className="border-white/50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" />
                               </FormControl>
                               <div className="space-y-1 leading-none">
                                <Label className="text-white/80">
                                    I agree to the <Link href="/terms" className="underline text-primary">Terms and Conditions</Link> and <Link href="/privacy" className="underline text-primary">Privacy Policy</Link>.
                                </Label>
                                <FormMessage className="text-primary" />
                               </div>
                            </FormItem>
                        )} />
                    </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between pt-6">
              <Button type="button" variant="outline" onClick={handlePrevStep} disabled={currentStep === 0 || loading} className="bg-transparent text-white border-white/50 hover:bg-white/10">
                Back
              </Button>
              {currentStep < steps.length - 1 ? (
                <Button type="button" onClick={handleNextStep} disabled={loading} className="bg-primary hover:bg-primary/90">
                  Next
                </Button>
              ) : (
                <Button type="submit" disabled={loading} className="bg-primary hover:bg-primary/90">
                  {loading ? <Loader2 className="animate-spin mr-2" /> : null}
                  Submit Application
                </Button>
              )}
            </div>
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  );
}

// Custom Input component to handle icon
const CustomInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement> & { icon?: React.ElementType }>(({ icon: Icon, ...props }, ref) => (
  <div className="relative">
    {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />}
    <Input ref={ref} {...props} className={`pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:ring-primary/50 focus:border-primary/50 transition-all`} />
    <FormMessage className="text-primary" />
  </div>
));
CustomInput.displayName = "CustomInput";
