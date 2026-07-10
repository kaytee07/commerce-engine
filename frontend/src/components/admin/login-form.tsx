"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import type { AdminUser, ApiResponse } from "@/lib/admin/contracts";

type LoginFormProps = {
  nextPath: string;
};

export function LoginForm({ nextPath }: LoginFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsPending(true);

    const formData = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email: formData.get("email"),
          password: formData.get("password"),
        }),
      });
      const result = (await response.json()) as ApiResponse<AdminUser>;

      if (!response.ok || !result.success) {
        setError(
          result.success
            ? "Unable to sign in."
            : result.error.message || "Unable to sign in.",
        );
        return;
      }

      router.replace(nextPath);
      router.refresh();
    } catch {
      setError("The admin service is unavailable. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form className="admin-login-form" onSubmit={handleSubmit}>
      <div className="admin-field">
        <label htmlFor="email">Work email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="you@company.com"
          required
          autoFocus
        />
      </div>

      <div className="admin-field">
        <div className="admin-field-heading">
          <label htmlFor="password">Password</label>
          <span>Secure access</span>
        </div>
        <div className="admin-password-field">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />
          <button
            type="button"
            className="admin-password-toggle"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </div>

      <div
        className={`admin-form-message${error ? " is-visible" : ""}`}
        role="alert"
        aria-live="polite"
      >
        {error}
      </div>

      <button className="admin-primary-button" type="submit" disabled={isPending}>
        <span>{isPending ? "Verifying access" : "Continue to admin"}</span>
        <span className="admin-button-arrow" aria-hidden="true">
          {isPending ? <span className="admin-spinner" /> : "↗"}
        </span>
      </button>
    </form>
  );
}
