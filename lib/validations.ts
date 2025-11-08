import { z } from "zod"

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export const preorderSchema = z
  .object({
    quantity: z.number().min(1, "Quantity must be at least 1").optional(),
    budget: z.number().min(1, "Budget must be at least 1").optional(),
  })
  .refine((data) => data.quantity || data.budget, { message: "Either quantity or budget must be specified" })

export type RegisterInput = z.infer<typeof registerSchema>
export type PreorderInput = z.infer<typeof preorderSchema>
