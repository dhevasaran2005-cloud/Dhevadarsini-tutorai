'use client';

import { useUser, useFirebase, useMemoFirebase } from '@/firebase';
import { useDoc } from '@/firebase/firestore/use-doc';
import { doc, DocumentData } from 'firebase/firestore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { User as UserIcon, Mail, Book, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

type UserProfile = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
};

const ProfileItem = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | undefined }) => (
    <div className="flex items-center gap-4">
        <div className="bg-secondary p-2 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="font-medium">{value || 'Not set'}</p>
        </div>
    </div>
);

export default function ProfilePage() {
    const { user, isUserLoading } = useUser();
    const { firestore } = useFirebase();
    const router = useRouter();

    useEffect(() => {
      if (!isUserLoading && !user) {
        router.push('/login');
      }
    }, [user, isUserLoading, router]);

    const userDocRef = useMemoFirebase(() => {
        if (!user) return null;
        return doc(firestore, 'users', user.uid);
    }, [firestore, user]);

    const { data: userData, isLoading: isUserDataLoading } = useDoc<UserProfile>(userDocRef);

    if (isUserLoading || isUserDataLoading) {
        return <ProfileSkeleton />;
    }

    if (!user || !userData) {
        // This can happen briefly before the redirect kicks in
        return <ProfileSkeleton />;
    }

    const { firstName, lastName, email } = userData;
    const userInitial = (firstName?.[0] || '') + (lastName?.[0] || '');

    return (
        <div className="container mx-auto max-w-4xl px-4 py-8">
            <Card className="overflow-hidden">
                <div className="bg-primary/10 p-8 flex flex-col md:flex-row items-center gap-6">
                    <Avatar className="h-24 w-24 border-4 border-background shadow-md">
                        <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'User'} />
                        <AvatarFallback className="text-3xl">
                            {userInitial || <UserIcon />}
                        </AvatarFallback>
                    </Avatar>
                    <div className="text-center md:text-left">
                        <h1 className="font-headline text-4xl font-bold text-primary">{firstName} {lastName}</h1>
                        <p className="text-muted-foreground">{email}</p>
                        <Button variant="outline" size="sm" className="mt-4">Edit Profile</Button>
                    </div>
                </div>

                <CardContent className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                       <ProfileItem icon={<Mail className="h-5 w-5 text-primary" />} label="Email Address" value={email} />
                       <ProfileItem icon={<UserIcon className="h-5 w-5 text-primary" />} label="Display Name" value={user.displayName || `${firstName} ${lastName}`} />
                       <ProfileItem icon={<Calendar className="h-5 w-5 text-primary" />} label="Joined Date" value={user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : undefined} />
                       <ProfileItem icon={<Book className="h-5 w-5 text-primary" />} label="User ID" value={user.uid} />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

const ProfileSkeleton = () => (
    <div className="container mx-auto max-w-4xl px-4 py-8">
        <Card className="overflow-hidden">
            <div className="bg-muted/50 p-8 flex flex-col md:flex-row items-center gap-6">
                <Skeleton className="h-24 w-24 rounded-full" />
                <div className="space-y-2 text-center md:text-left">
                    <Skeleton className="h-10 w-64" />
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-9 w-28 mt-4" />
                </div>
            </div>
            <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="flex items-center gap-4">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-20" />
                                <Skeleton className="h-5 w-40" />
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    </div>
);
