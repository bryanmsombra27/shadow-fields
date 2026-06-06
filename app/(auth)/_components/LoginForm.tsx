"use client";

import { useState, type FC } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ValidationMessage } from "@/app/_components/shared";
import { makeApiRequest } from "@/app/_helpers/fetchData";
import { useRouter } from "next/navigation";

const loginSchema = z.object({
  email: z.string({ error: "El correo debe ser valido" }),
  password: z
    .string()
    .min(6, { error: "La contraseña debe de tener minimo 6 caracteres" }),
});

interface LoginForm {
  email: string;
  password: string;
}

interface LoginFormProps {}
const LoginForm: FC<LoginFormProps> = ({}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const handleLoginSubmit = async (form: LoginForm) => {
    setLoading(true);
    try {
      const response = await makeApiRequest<LoginResponse>({
        url: "auth/login",
        body: {
          emailOrPhone: form.email,
          password: form.password,
        },
        method: "POST",
      });
      localStorage.setItem("token", response.token);

      router.replace("/");
    } catch (error) {
      reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleLoginSubmit)}
      method="POST"
      className="bg-white  p-5 rounded-2xl space-y-2 min-w-full md:min-w-sm"
    >
      <h1 className="font-bold  text-2xl my-5">Inicia Sesión</h1>
      <div className="form-group flex flex-col">
        <label
          htmlFor="email"
          className="text-lg "
        >
          Email:
        </label>
        <input
          className="p-3 rounded-2xl  border-2 border-gray-400"
          type="email"
          id="email"
          placeholder="test@test.com"
          {...register("email", { required: true })}
        />
        {errors.email && <ValidationMessage message={errors.email.message!} />}
      </div>
      <div className="form-group flex flex-col">
        <label
          htmlFor="password"
          className="text-lg "
        >
          Contraseña:
        </label>
        <input
          className="p-3 rounded-2xl  border-2 border-gray-400"
          type="password"
          id="password"
          {...register("password", { required: true })}
          placeholder="*****"
        />
        {errors.password && (
          <ValidationMessage message={errors.password.message!} />
        )}
      </div>

      <input
        className={`p-2 rounded-lg w-full mt-5 bg-cyan-400 hover:bg-cyan-500 text-white ${loading && "pointer-events-none bg-gray-100 cursor-not-allowed"} `}
        type="submit"
        value="Iniciar sesión"
        disabled={loading}
      />

      <span>
        ¿Aún no tienes cuenta?,
        <a href="/register">¡Registrate!</a>
      </span>
    </form>
  );
};

export default LoginForm;
