"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { AuthShell } from "@/components/auth-shell";
import { PasswordInput } from "@/components/password-input";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};

    if (!email.trim()) nextErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address";
    }
    if (!password) nextErrors.password = "Password is required";
    else if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice("");
      return;
    }

    setNotice("Sign-in is not connected yet. Supabase authentication will enable account access.");
  }

  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to your account to continue"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="login-email" className="font-medium text-zinc-700">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            placeholder="Enter your email address"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            className="h-11 w-full rounded-md border border-zinc-300 px-3 text-sm text-zinc-900 outline-none transition focus:border-store-purple focus:ring-2 focus:ring-store-purple/20"
          />
          {errors.email && (
            <p id="login-email-error" className="text-sm text-red-500">
              {errors.email}
            </p>
          )}
        </div>

        <PasswordInput
          label="Password"
          value={password}
          onChange={setPassword}
          error={errors.password}
          autoComplete="current-password"
          placeholder="Enter your password"
        />

        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-zinc-600">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 accent-store-purple"
            />
            Remember me
          </label>
          <button
            type="button"
            onClick={() => setNotice("Password recovery will be available once account services are connected.")}
            className="cursor-pointer font-medium text-store-purple hover:underline"
          >
            Forgot password?
          </button>
        </div>

        {notice && (
          <p role="status" className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900">
            {notice}
          </p>
        )}

        <button
          type="submit"
          className="h-11 w-full cursor-pointer rounded-md bg-store-purple px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-store-purple-dark"
        >
          Sign In
        </button>
      </form>

      <p className="mt-2 pt-2 text-center text-sm text-zinc-500">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-medium text-store-purple hover:underline">
          Register here
        </Link>
      </p>
    </AuthShell>
  );
}
