import { z } from "zod"



export const signupSchema = z.object({
    fullname: z.string().
        min(3, { error: "Name must be at least 3 characters" })
        .max(50, { error: "Name must be at most 50 characters" })
        .regex(/^[\p{L}]+(?: [\p{L}]+)*$/u, { error: "Name can contain letters and single spaces only" }),
        
    email: z.string().email({ error: "Please enter a valid email address" }),

    jobTitle: z.string().max(50, { error: "Job title must be at most 50 characters" }).optional(),

    password: z.string().
        min(8, { error: "Password must be at least 8 characters" }).
        max(64, { error: "Password must be at most 64 characters" }).
        regex(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%&*!])\S+$/,
            {
                error: "Password must contain uppercase, lowercase, number, and special character, with no spaces",
            }
        )
    ,

    confirmPassword: z.string()
})
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"]
    })
export type SignupFormData = z.infer<typeof signupSchema>