import { useTranslation } from "react-i18next";
import { useAuthContext } from "@/context/authContext";
import Button from "./ui/Button";

interface ConnectWalletButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const IdentityKitButton = ({ onClick, ...props } : ConnectWalletButtonProps) => {
  return <Button className="justify-center inline-block" onClick={onClick}>Login</Button>;
};

export default IdentityKitButton;
