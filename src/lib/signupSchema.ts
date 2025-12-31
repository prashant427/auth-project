import * as z from "zod"

  export interface ActionResponse<T = any> {
      success: boolean
      message: string
      errors?: {
          [K in keyof T]?: string[]
      }
      inputs?: T
  }
  export const formSchema = z.object({
"username": z.string({ error: 'This field is required' }).min(3, { error: 'Username must be at least 3 characters long' }).max(20, { error: 'Username must be at most 20 characters long' }),
"email": z.email({error: 'Please enter a valid email'}).optional(),
"password": z.string({ error: 'This field is required' })
});