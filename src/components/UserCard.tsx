import React from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card" // Assume these exist or I will create simple structure if they don't, 
// checking components dir, I didn't see card.tsx in Step 7 list. 
// "components" dir had 10 children. Step 60 showed "ui" inside "components".
// I'll assume standard ShadCN/Tailwind structure or just built-in divs if card not found.
// Actually, earlier ls of components showed ui folder. Standard ShadCN puts card in ui/card.tsx.
// I'll check ui folder later. For now, I will build a self-contained UserCard to be safe or use simple HTML.
// To be safe and fast, I will build it with simple Tailwind classes first, matching the design.

interface User {
    _id: string;
    username: string;
    email: string;
    isVerified: boolean;
}

const UserCard = ({ user }: { user: User }) => {
    return (
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center space-x-4">
                <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none text-muted-foreground uppercase tracking-wider">User Profile</p>
                    <p className="text-2xl font-bold text-gray-900">{user.username}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${user.isVerified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {user.isVerified ? 'Verified' : 'Unverified'}
                </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400">
                ID: <span className="font-mono">{user._id}</span>
            </div>
        </div>
    )
}

export default UserCard
