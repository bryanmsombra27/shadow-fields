"use server";
import { redirect } from "next/navigation";
import * as z from "zod";

const loginSchema = z.object({
  email: z.string({ error: "El correo debe ser valido" }),
  password: z
    .string()
    .min(6, { error: "La contraseña debe de tener minimo 6 caracteres" }),
});

export async function login(initialState: any, formData: FormData) {
  const email = formData.get("email") ?? "";
  const password = formData.get("password") ?? "";

  const validatedFields = loginSchema.safeParse({
    email,
    password,
  });

  if (!validatedFields.success) {
    return {
      //   errors: validatedFields.error.flatten().fieldErrors,
      //   errors: z.treeifyError(validatedFields.error).errors.flat(),
      errors: z.treeifyError(validatedFields.error).properties,
    };
  }
  return {
    message: "Login Exitoso!",
    token: "KOSOTOKEN",
  };
  const data = await fetch("http://localhost:3000/auth/login", {
    method: "POST",
    body: JSON.stringify({
      emailOrPhone: email,
      password,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  const response = await data.json();
  if (response) {
    redirect("/dashboard", "push");
  } else {
    redirect("/login", "replace");
  }
}
