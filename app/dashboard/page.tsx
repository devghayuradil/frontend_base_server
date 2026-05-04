'use client';

import { useAppDispatch, useAppSelector } from '@/lib/store/store';
import { logoutSuccess } from '@/lib/store/features/auth/authSlice';
import { authService } from '@/lib/services/auth';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
    const user = useAppSelector((state) => state.auth.user);
    const dispatch = useAppDispatch();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await authService.logout();
        } finally {
            dispatch(logoutSuccess());
            router.push('/login');
        }
    };

    if (!user) return null;

    return (
        <div className="p-8 bg-background min-h-screen">
            <div className="flex items-center justify-between mb-8">
                <h1 className="h1-bold text-foreground">Dashboard</h1>
                <Button onClick={handleLogout} variant="destructive">
                    Logout
                </Button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border border-border">
                <h2 className="h3-semibold text-foreground mb-4">User Profile</h2>
                <div className="space-y-3">
                    <p className="body-regular text-muted-foreground">
                        <strong className="body-semibold text-foreground mr-2">Name:</strong> {user.name}
                    </p>
                    <p className="body-regular text-muted-foreground">
                        <strong className="body-semibold text-foreground mr-2">Email:</strong> {user.email}
                    </p>
                    <p className="body-regular text-muted-foreground">
                        <strong className="body-semibold text-foreground mr-2">Role:</strong> {user.role}
                    </p>
                    <p className="body-regular text-muted-foreground">
                        <strong className="body-semibold text-foreground mr-2">Status:</strong> 
                        <span className={`ml-1 ${user.accountConfimation.status ? 'text-green-600' : 'text-amber-600'}`}>
                            {user.accountConfimation.status ? 'Confirmed' : 'Pending'}
                        </span>
                    </p>
                </div>
            </div>
        </div>
    );
}
