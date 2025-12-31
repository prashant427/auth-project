"use client"
import axios from 'axios'
import Link from 'next/link'
import React, { useState, useEffect } from 'react' // Added React import if needed for strict mode, though Next.js handles it.
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

import UserCard from '@/components/UserCard'

export default function DashboardPage() {
    const router = useRouter()
    const [data, setData] = useState<any>(null) // Using any for simplicity as User type might be complex to import fully here without strict sharing
    // Ideally import User type
    const [loading, setLoading] = useState(true)

    const logout = async () => {
        try {
            await axios.get('/api/users/logout')
            router.push('/login')
        } catch (error: any) {
            console.log(error.message)
        }
    }

    const getUserDetails = async () => {
        try {
            const res = await axios.get('/api/users/me')
            console.log(res.data)
            setData(res.data.data)
        } catch (error: any) {
            console.log(error.message)
            // If fetching me fails, it might mean token expired or issue
            // but middleware should handle protection
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getUserDetails();
    }, [])

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-sky-50">
            <div className='p-8 bg-white rounded-lg shadow-md w-full max-w-2xl'>
                <h1 className='text-3xl font-bold mb-6 text-center text-gray-800'>Dashboard</h1>

                {loading ? (
                    <p className="text-center text-gray-500">Loading user data...</p>
                ) : (
                    <>
                        <div className="mb-6">
                            {data ? <UserCard user={data} /> : <p className="text-center text-red-500">Failed to load user data</p>}
                        </div>
                    </>
                )}

                <hr className="my-6 border-gray-200" />

                <div className='flex justify-center'>
                    <Button onClick={logout} className="bg-red-500 hover:bg-red-600">Logout</Button>
                </div>
            </div>
        </div>
    )
}
