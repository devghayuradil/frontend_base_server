'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { authService } from '@/lib/services/auth';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    phoneNumber: z.string().min(10, 'Invalid phone number'),
    password: z.string()
        .min(8, 'Password must be at least 8 characters')
        .max(16, 'Password must be at most 16 characters')
        .regex(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*\W)(?!.* ).{8,16}$/, 
            'Password must contain at least one uppercase, one lowercase, one number, and one special character'),
    consent: z.boolean().refine(val => val === true, "You must agree to the terms and conditions"),
});

type RegisterValues = z.infer<typeof registerSchema>;

export const RegisterForm = () => {
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const form = useForm<RegisterValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: '',
            email: '',
            phoneNumber: '',
            password: '',
            consent: false,
        },
    });

    const onSubmit = async (values: RegisterValues) => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await authService.register(values);
            if (res.success) {
                router.push('/login');
            }
        } catch (err: any) {
            setError(err.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };


    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md border border-border">
            <h2 className="h2-bold text-center text-foreground">Create Account</h2>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="body-medium block mb-1">Full Name</label>
                    <input
                        {...form.register('name')}
                        type="text"
                        className="w-full px-3 py-2 border rounded-md border-input bg-background focus:ring-ring focus:border-ring"
                    />
                    {form.formState.errors.name && (
                        <p className="small-medium mt-1 text-destructive">{form.formState.errors.name.message}</p>
                    )}
                </div>
                <div>
                    <label className="body-medium block mb-1">Email</label>
                    <input
                        {...form.register('email')}
                        type="email"
                        className="w-full px-3 py-2 border rounded-md border-input bg-background focus:ring-ring focus:border-ring"
                    />
                    {form.formState.errors.email && (
                        <p className="small-medium mt-1 text-destructive">{form.formState.errors.email.message}</p>
                    )}
                </div>
                <div>
                    <label className="body-medium block mb-1">Phone Number (with country code)</label>
                    <input
                        {...form.register('phoneNumber')}
                        type="text"
                        placeholder="923001234567"
                        className="w-full px-3 py-2 border rounded-md border-input bg-background focus:ring-ring focus:border-ring"
                    />
                    {form.formState.errors.phoneNumber && (
                        <p className="small-medium mt-1 text-destructive">{form.formState.errors.phoneNumber.message}</p>
                    )}
                </div>
                <div>
                    <label className="body-medium block mb-1">Password</label>
                    <input
                        {...form.register('password')}
                        type="password"
                        className="w-full px-3 py-2 border rounded-md border-input bg-background focus:ring-ring focus:border-ring"
                    />
                    {form.formState.errors.password && (
                        <p className="small-medium mt-1 text-destructive">{form.formState.errors.password.message}</p>
                    )}
                </div>
                <div className="flex items-start">
                    <div className="flex items-center h-5">
                        <input
                            {...form.register('consent')}
                            id="consent"
                            type="checkbox"
                            className="w-4 h-4 text-primary border-input rounded focus:ring-ring"
                        />
                    </div>
                    <div className="ml-3">
                        <label htmlFor="consent" className="body-medium text-muted-foreground">
                            I agree to the terms and conditions and consent to the processing of my data.
                        </label>
                        {form.formState.errors.consent && (
                            <p className="small-medium mt-1 text-destructive">{form.formState.errors.consent.message}</p>
                        )}
                    </div>
                </div>
                {error && <p className="body-medium text-destructive text-center">{error}</p>}
                <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? 'Creating Account...' : 'Register'}
                </Button>
            </form>
            <div className="text-center">
                <p className="body-regular text-muted-foreground">
                    Already have an account?{' '}
                    <Link href="/login" className="body-semibold text-primary hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
};
