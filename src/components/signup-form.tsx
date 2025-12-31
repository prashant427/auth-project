"use client"
import * as z from "zod"
import { formSchema } from '@/lib/signupSchema'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, Controller } from "react-hook-form"
import {useState} from "react"
import { motion } from "motion/react"
import { Check } from "lucide-react"
import { Field, FieldGroup, FieldContent, FieldLabel, FieldDescription, FieldError, FieldSeparator } from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Password } from "@/components/password"
import axios from "axios"
import { useRouter } from "next/navigation"



type Schema = z.infer<typeof formSchema>;

export function SignupForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const [isExecuting, setIsExecuting] = useState(false);
  const [hasSucceeded, setHasSucceeded] = useState(false);

const form = useForm<Schema>({
  resolver: zodResolver(formSchema as any),
})

const handleSubmit = form.handleSubmit(async (data: Schema) => {

    try {
            setLoading(true);
            setError("");
            setIsExecuting(true);
            const response = await axios.post("/api/users/signup", data);
            if (response.data.success) {
                setHasSucceeded(true);
                router.push("/login");
            }
        } catch (err: any) {
            console.log("Login failed", err.message);
            setError(err.response?.data?.error || "Login failed");
        } finally {
            setLoading(false);
        }
  });

  if (hasSucceeded) {
    return (<div className="p-2 sm:p-5 md:p-8 w-full rounded-md gap-2 border">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, stiffness: 300, damping: 25 }}
          className="h-full py-6 px-3"
        >
          <motion.div
            initial={{ scale: 0.5 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.3,
              type: "spring",
              stiffness: 500,
              damping: 15,
            }}
            className="mb-4 flex justify-center border rounded-full w-fit mx-auto p-2"
          >
            <Check className="size-8" />
          </motion.div>
          <h2 className="text-center text-2xl text-pretty font-bold mb-2">
            Thank you
          </h2>
          <p className="text-center text-lg text-pretty text-muted-foreground">
            Form submitted successfully, we will get back to you soon
          </p>
        </motion.div>
      </div>)
  }
return (
      <form onSubmit={handleSubmit} className="p-2 sm:p-5 md:p-8 w-full rounded-md gap-2 border max-w-3xl mx-auto">
        <FieldGroup className="grid md:grid-cols-6 gap-4 mb-6">
          <h1 className="mt-6 mb-1 font-extrabold text-3xl tracking-tight col-span-full">Sign Up</h1>
<p className="tracking-wide text-muted-foreground mb-5 text-wrap text-sm col-span-full">You need an account to get started</p>



        <Controller
          name="username"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="gap-1 col-span-full ">
            <FieldLabel htmlFor="username">Username *</FieldLabel>
              <Input
                {...field}
                id="username"
                type="text"
                onChange={(e) => {
                field.onChange(e.target.value)
                }}
                aria-invalid={fieldState.invalid}
                placeholder="Enter the name you like to callout"
                
              />
              
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="gap-1 col-span-full">
            <FieldLabel htmlFor="email">Email *</FieldLabel>
              <Input
                {...field}
                id="email"
                type="text"
                onChange={(e) => {
                field.onChange(e.target.value)
                }}
                aria-invalid={fieldState.invalid}
                placeholder="Enter your Email"
                
              />
              
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller 
          name="password" 
          control={form.control} 
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="gap-1 col-span-full md:col-span-3">
            <FieldContent className="gap-0.5">
              <FieldLabel htmlFor="password">Password *</FieldLabel>
              
            </FieldContent>
              <Password
                {...field}
                aria-invalid={fieldState.invalid}
                id="password"
                placeholder="Password"
                
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
        )} />

        <Controller 
          name="confirm-password" 
          control={form.control} 
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="gap-1 col-span-full md:col-span-3">
            <FieldContent className="gap-0.5">
              <FieldLabel htmlFor="confirm-password">Confirm Password *</FieldLabel>
              
            </FieldContent>
              <Password
                {...field}
                aria-invalid={fieldState.invalid}
                id="confirm-password"
                placeholder="Confirm Password"
                
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
        )} />
          </FieldGroup>
          <div className="flex justify-end items-center w-full">
            <Button>
              {isExecuting ? 'Submitting...' : 'Submit'}
            </Button>
          </div>
      </form>
)}
