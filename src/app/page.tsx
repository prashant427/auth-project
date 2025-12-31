"use client"
import axios from "axios"
import Link from "next/link"
import React, { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import UserCard from "@/components/UserCard"

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await axios.get("/api/users/me")
        setUser(res.data.data)
      } catch (error) {
        // Not logged in
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    getUser()
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-sky-50">
      <div className="text-center space-y-4 max-w-2xl px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Auth Project</h1>
        <p className="text-gray-600 mb-8">
          Welcome to the authentication demo. {user ? "You are logged in." : "Please login or signup to continue."}
        </p>

        {loading ? (
          <p>Loading...</p>
        ) : user ? (
          <div className="space-y-6">
            <UserCard user={user} />
            <div className="flex justify-center gap-4">
              <Link href="/dashboard">
                <Button>Go to Dashboard</Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="flex gap-4 justify-center">
            <Link href="/login">
              <Button>Login</Button>
            </Link>
            <Link href="/signup">
              <Button variant="outline">Sign Up</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
