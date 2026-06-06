import type { FC } from "react";

interface ValidationMessageProps {
  message: string;
}
const ValidationMessage: FC<ValidationMessageProps> = ({ message }) => {
  return <span className="text-red-400 mt-2"> {message} </span>;
};

export default ValidationMessage;
