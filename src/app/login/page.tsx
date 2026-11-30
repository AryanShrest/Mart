import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Sign In | Mart",
  description: "Sign in to your Mart account.",
};

export default function LoginPage() {
  return <LoginForm />;
}
