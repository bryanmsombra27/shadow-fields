import { Metadata } from "next";

import type { FC } from "react";
import LoginForm from "../_components/LoginForm";

export const metadata: Metadata = {
  title: "Login",
  description: "Inicio de sesión para clientes y administradores",
};

interface pageProps {}
const page: FC<pageProps> = ({}) => {
  return (
    <>
      <div className=" p-4 flex flex-center items-center h-dvh justify-center flex-col">
        <LoginForm />
      </div>
    </>
  );
};

export default page;
