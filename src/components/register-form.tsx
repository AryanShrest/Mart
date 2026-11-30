"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent, type KeyboardEvent } from "react";
import { AuthShell } from "@/components/auth-shell";
import { PasswordInput } from "@/components/password-input";

const strengthLabels = ["Very weak", "Weak", "Fair", "Strong", "Very strong"];
const strengthColors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-600", "bg-emerald-700"];

function getPasswordStrength(value: string) {
  if (!value) return 0;
  let score = 0;
  if (value.length >= 8) score += 1;
  if (value.length >= 12) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  return Math.min(4, score);
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds % 60).toString().padStart(2, "0")}`;
}

export function RegisterForm() {
  const [step, setStep] = useState<"credentials" | "verify">("credentials");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [seconds, setSeconds] = useState(600);
  const codeRefs = useRef<Array<HTMLInputElement | null>>([]);
  const strength = getPasswordStrength(password);

  useEffect(() => {
    if (step !== "verify") return;
    const interval = window.setInterval(() => {
      setSeconds((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [step]);

  function handleCredentialsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = "Name is required";
    if (!email.trim()) nextErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address";
    }
    if (!password) nextErrors.password = "Password is required";
    else if (password.length < 12) {
      nextErrors.password = "Password must be at least 12 characters";
    } else if (
      !/[a-z]/.test(password) ||
      !/[A-Z]/.test(password) ||
      !/\d/.test(password) ||
      !/[^A-Za-z0-9]/.test(password)
    ) {
      nextErrors.password = "Use upper and lowercase letters, a number, and a symbol";
    }
    if (!confirmPassword) nextErrors.confirmPassword = "Please confirm your password";
    else if (password !== confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setNotice("");
      return;
    }

    setCode(Array(6).fill(""));
    setSeconds(600);
    setStep("verify");
    setNotice("Preview only — no verification email has been sent.");
  }

  function updateCode(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    setCode((current) => current.map((item, itemIndex) => (itemIndex === index ? digit : item)));
    if (digit && index < 5) codeRefs.current[index + 1]?.focus();
  }

  function handleCodeKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !code[index] && index > 0) {
      codeRefs.current[index - 1]?.focus();
    }
  }

  function handleCodePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const digits = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!digits) return;
    const nextCode = Array(6).fill("");
    digits.split("").forEach((digit, index) => {
      nextCode[index] = digit;
    });
    setCode(nextCode);
    codeRefs.current[Math.min(digits.length, 5)]?.focus();
  }

  const codeComplete = code.every((digit) => /^\d$/.test(digit));

  return (
    <AuthShell
      title={step === "credentials" ? "Create an account" : "Verify your email"}
      description={
        step === "credentials"
          ? "Fill in your details to get started"
          : `Enter the 6-digit code for ${email}`
      }
      wide
    >
      <div className="flex items-center gap-2" aria-label="Registration progress">
        <div
          aria-current={step === "credentials" ? "step" : undefined}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
            step === "credentials"
              ? "bg-store-purple text-white"
              : "bg-store-purple/10 text-store-purple"
          }`}
        >
          {step === "verify" && (
            <svg aria-label="Completed" role="img" viewBox="0 0 24 24" className="h-3 w-3" fill="none">
              <path d="m5 13 4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          Step 1
        </div>
        <div
          aria-current={step === "verify" ? "step" : undefined}
          className={`rounded-full px-3 py-1.5 text-xs font-medium ${
            step === "verify" ? "bg-store-purple text-white" : "bg-zinc-100 text-zinc-400"
          }`}
        >
          Step 2
        </div>
      </div>

      {step === "credentials" ? (
        <form onSubmit={handleCredentialsSubmit} noValidate className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="register-name" className="font-medium text-zinc-700">
              Name
            </label>
            <input
              id="register-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              placeholder="Enter your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "register-name-error" : undefined}
              className="h-11 w-full rounded-md border border-zinc-300 px-3 text-sm text-zinc-900 outline-none transition focus:border-store-purple focus:ring-2 focus:ring-store-purple/20"
            />
            {errors.name && (
              <p id="register-name-error" className="text-sm text-red-500">
                {errors.name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="register-email" className="font-medium text-zinc-700">
              Email Address
            </label>
            <input
              id="register-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="Enter your email address"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "register-email-error" : undefined}
              className="h-11 w-full rounded-md border border-zinc-300 px-3 text-sm text-zinc-900 outline-none transition focus:border-store-purple focus:ring-2 focus:ring-store-purple/20"
            />
            {errors.email && (
              <p id="register-email-error" className="text-sm text-red-500">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <PasswordInput
              label="Password"
              value={password}
              onChange={setPassword}
              error={errors.password}
              autoComplete="new-password"
              placeholder="Create a strong password"
            />
            {password && (
              <div className="mt-2 space-y-1.5" aria-live="polite">
                <div className="h-1.5 overflow-hidden rounded-full bg-zinc-100">
                  <div
                    className={`h-full rounded-full transition-all ${strengthColors[strength]}`}
                    style={{ width: `${(strength + 1) * 20}%` }}
                  />
                </div>
                <p className="text-xs text-zinc-500">
                  Password strength: <span className="font-medium text-zinc-700">{strengthLabels[strength]}</span>
                </p>
              </div>
            )}
          </div>

          <PasswordInput
            label="Confirm Password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            error={errors.confirmPassword}
            autoComplete="new-password"
            placeholder="Confirm your password"
          />

          {notice && (
            <p role="status" className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900">
              {notice}
            </p>
          )}

          <button
            type="submit"
            className="h-11 w-full cursor-pointer rounded-md bg-store-purple px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-store-purple-dark"
          >
            Continue
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-center gap-3" role="group" aria-label="Six-digit verification code">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(node) => {
                  codeRefs.current[index] = node;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                value={digit}
                onChange={(event) => updateCode(index, event.target.value)}
                onKeyDown={(event) => handleCodeKeyDown(index, event)}
                onPaste={index === 0 ? handleCodePaste : undefined}
                aria-label={`Verification code digit ${index + 1}`}
                className="h-12 w-11 rounded-md border border-zinc-300 text-center text-lg font-semibold text-zinc-900 outline-none transition focus:border-store-purple focus:ring-2 focus:ring-store-purple/20"
              />
            ))}
          </div>

          <div className="text-center">
            <p className={`text-sm ${seconds > 0 ? "text-zinc-500" : "font-medium text-red-500"}`}>
              {seconds > 0 ? (
                <>Code expires in <span className="font-medium text-zinc-700">{formatTime(seconds)}</span></>
              ) : (
                "Your code has expired."
              )}
            </p>
            <button
              type="button"
              disabled={seconds > 0}
              onClick={() => setNotice("Email delivery is not connected yet. No verification code has been sent.")}
              className="mt-1 inline-flex cursor-pointer items-center gap-1 p-0 text-sm font-medium text-store-purple hover:underline disabled:cursor-not-allowed disabled:text-zinc-400"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3 w-3" fill="none">
                <path d="M20 7v5h-5M4 17v-5h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M6.1 8a7 7 0 0 1 11.6-2L20 8M4 16l2.3 2A7 7 0 0 0 18 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              Resend code
            </button>
          </div>

          {notice && (
            <p role="status" className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900">
              {notice}
            </p>
          )}

          <button
            type="button"
            disabled={!codeComplete}
            onClick={() => setNotice("Email verification is not connected yet. No account has been created.")}
            className="h-11 w-full cursor-pointer rounded-md bg-store-purple px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-store-purple-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            Verify Email
          </button>

          <button
            type="button"
            onClick={() => {
              setStep("credentials");
              setNotice("");
            }}
            className="inline-flex w-full cursor-pointer items-center justify-center py-1 text-sm text-zinc-500 hover:text-zinc-800"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="mr-2 h-4 w-4" fill="none">
              <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to registration
          </button>
        </div>
      )}

      <p className="mt-2 pt-2 text-center text-sm text-zinc-500">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-store-purple hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
