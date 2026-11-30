import type { Metadata } from "next";
import { RegisterForm } from "@/components/register-form";

export const metadata: Metadata = {
  title: "Create Account | Mart",
  description: "Create your Mart account.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
