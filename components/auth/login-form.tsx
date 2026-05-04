'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAppDispatch } from '@/lib/store/store';
import { setCredentials } from '@/lib/store/features/auth/authSlice';
import { authService } from '@/lib/services/auth';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { OTPInput } from './otp-input';

const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginValues = z.infer<typeof loginSchema>;

export const LoginForm = () => {
    const dispatch = useAppDispatch();
    const router = useRouter();
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isOTPStep, setIsOTPStep] = useState(false);
    const [emailForOTP, setEmailForOTP] = useState('');
    const [otp, setOtp] = useState('');

    const form = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const onSubmit = async (values: LoginValues) => {
        setIsLoading(true);
        setError(null);
        try {
            const response: any = await authService.login(values);
            
            if (response.data.requiresConfirmation) {
                setIsOTPStep(true);
                setEmailForOTP(values.email);
            } else {
                dispatch(setCredentials(response.data.user));
                router.push('/dashboard');
            }
        } catch (err: any) {
            setError(err.message || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    const onVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!otp || otp.length !== 6) {
            setError('Please enter a valid 6-digit code');
            return;
        }

        setIsLoading(true);
        setError(null);
        try {
            const response: any = await authService.verifyOTP({
                email: emailForOTP,
                code: otp,
            });
            dispatch(setCredentials(response.data.user));
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.message || 'Verification failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md border border-border">
            <h2 className="h2-bold text-center text-foreground">
                {isOTPStep ? 'Verify Your Email' : 'Login to NodePress'}
            </h2>
            
            {isOTPStep ? (
                <form onSubmit={onVerifyOTP} className="space-y-6">
                    <p className="body-regular text-muted-foreground text-center">
                        We've sent a 6-digit verification code to <span className="body-semibold text-foreground">{emailForOTP}</span>
                    </p>
                    <div className="py-2">
                        <label className="body-medium block text-center mb-4">Verification Code</label>
                        <OTPInput 
                            length={6} 
                            onComplete={(code) => setOtp(code)} 
                        />
                    </div>
                    {error && <p className="body-medium text-destructive text-center">{error}</p>}
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? 'Verifying...' : 'Verify & Login'}
                    </Button>
                    <button 
                        type="button" 
                        onClick={() => setIsOTPStep(false)}
                        className="body-medium w-full text-primary hover:underline"
                    >
                        Back to Login
                    </button>
                </form>
            ) : (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                    {error && <p className="body-medium text-destructive text-center">{error}</p>}
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? 'Logging in...' : 'Login'}
                    </Button>
                </form>
            )}

            {!isOTPStep && (
                <div className="text-center">
                    <p className="body-regular text-muted-foreground">
                        Don't have an account?{' '}
                        <Link href="/register" className="body-semibold text-primary hover:underline">
                            Register
                        </Link>
                    </p>
                </div>
            )}
        </div>
    );
};
