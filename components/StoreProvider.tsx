'use client';

import { Provider } from 'react-redux';
import { store } from '@/lib/store/store';
import { useEffect } from 'react';
import { fetchCurrentUser } from '@/lib/store/features/auth/authSlice';

export function StoreProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        store.dispatch(fetchCurrentUser());
    }, []);

    return <Provider store={store}>{children}</Provider>;
}
