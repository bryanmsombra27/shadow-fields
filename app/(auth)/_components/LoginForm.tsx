"use client";

import { useActionState, useState, type FC } from "react";
import { login } from "../_lib/actions";

const initialState: any = {
  message: "",
};

interface LoginFormProps {}
const LoginForm: FC<LoginFormProps> = ({}) => {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form
      action={formAction}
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
          name="email"
          placeholder="test@test.com"
        />
        {state.email.errors}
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
          name="password"
          placeholder="*****"
        />
      </div>

      <input
        className={`p-2 rounded-lg w-full mt-5 bg-cyan-400 hover:bg-cyan-500 text-white ${pending && "pointer-events-none bg-gray-100 cursor-not-allowed"} `}
        type="submit"
        disabled={pending}
        value="Iniciar sesión"
      />

      <span>
        ¿Aún no tienes cuenta?,
        <a href="/register">¡Registrate!</a>
      </span>
    </form>
  );
};

export default LoginForm;
