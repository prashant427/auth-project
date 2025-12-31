"use client"
import React, { useState } from 'react'
import * as z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, Controller } from "react-hook-form"
import axios from "axios"
import { useRouter } from "next/navigation"
import { Check } from "lucide-react"
import { motion } from "motion/react"

import { Field, FieldGroup, FieldContent, FieldLabel, FieldError } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Password } from "@/components/password"

const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
})

type Schema = z.infer<typeof loginSchema>;

export function LoginForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const form = useForm<Schema>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        }
    })

    const handleSubmit = form.handleSubmit(async (data: Schema) => {
        try {
            setLoading(true);
            setError("");
            const response = await axios.post("/api/users/login", data);
            if (response.data.success) {
                router.push("/dashboard");
            }
        } catch (err: any) {
            console.log("Login failed", err.message);
            setError(err.response?.data?.error || "Login failed");
        } finally {
            setLoading(false);
        }
    });

    return (
        <form onSubmit={handleSubmit} className="p-2 sm:p-5 md:p-8 w-full rounded-md gap-2 border max-w-md mx-auto bg-white shadow-sm">
            <FieldGroup className="grid gap-4 mb-6">
                <h1 className="mt-6 mb-1 font-extrabold text-3xl tracking-tight col-span-full">Login</h1>
                <p className="tracking-wide text-muted-foreground mb-5 text-wrap text-sm col-span-full">Welcome back! Please enter your details.</p>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                <Controller
                    name="email"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid} className="gap-1 col-span-full">
                            <FieldLabel htmlFor="email">Email</FieldLabel>
                            <Input
                                {...field}
                                id="email"
                                placeholder="Enter your email"
                                aria-invalid={fieldState.invalid}
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />

                <Controller
                    name="password"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid} className="gap-1 col-span-full">
                            <FieldLabel htmlFor="password">Password</FieldLabel>
                            <Password
                                {...field}
                                id="password"
                                placeholder="Password"
                                aria-invalid={fieldState.invalid}
                            />
                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />
            </FieldGroup>

            <div className="flex justify-end items-center w-full">
                <Button disabled={loading}>
                    {loading ? 'Processing...' : 'Login'}
                </Button>
            </div>
            <div className="mt-4 text-center text-sm text-muted-foreground">
                Don't have an account? <a href="/signup" className="underline hover:text-primary">Sign up</a>
            </div>
        </form>
    )
}
