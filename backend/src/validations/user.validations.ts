import { email, z } from "zod";

export const registerUserValidation = z.object({
  firstName: z
    .string("First name is required.")
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name is too long")
    .regex(/^[a-zA-Z\s]+$/, {
      message: "firstName should contain only alphabets.",
    }),

  lastName: z
    .string("Last name is required.")
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name is too long")
    .regex(/^[a-zA-Z\s]+$/, {
      message: "Last should contain only alphabets.",
    }),

  email: z
    .email("Invalid email entered."),

  phoneNo: z
    .string("Phone number is required.")
    // Indian-style 10 digits or +country pattern—adjust as needed
    .regex(/^\+?\d{10,15}$/, "Phone number must be 10–15 digits (can include +country code)"),

  password: z
    .string("Password is required.")
    .min(8, "Password must be at least 8 characters")
    // Optional extra rules:
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character")
});

export const loginUserValidation = z.object({
  email: z
    .email("Invalid email entered."),
  password: z
    .string("Password is required.")
})

export const usernameValidation = z
  .string("Username is required")
  .min(5, "Username must be at least 5 characters")
  .max(20, "Username should not more than 20 characters")
  .regex(/^[a-zA-Z0-9_]+$/, "Username should not contain special characters");