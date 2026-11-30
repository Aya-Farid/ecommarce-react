"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserRoundPlus } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import {
  RegisterSchema,
  type RegisterFormValues,
} from "@/features/auth/schemas/register.schema";
import { registerAction } from "@/features/auth/actions/register.action";
import type { SignupUser } from "@/features/auth/types";

type FieldErrors = Partial<Record<keyof RegisterFormValues | "terms", string>>;

function GoogleMark() {
  return <span aria-hidden="true" className="text-[20px] font-bold leading-none text-[#ea4335]">G</span>;
}

function FacebookMark() {
  return (
    <svg aria-hidden="true" className="size-[17px]" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" fill="#1877f2" />
      <path d="M13.7 20v-7h2.35l.35-2.73H13.7V8.53c0-.79.22-1.33 1.36-1.33h1.45V4.76c-.25-.03-1.12-.11-2.13-.11-2.1 0-3.54 1.28-3.54 3.64v1.98H8.46V13h2.38v7h2.86Z" fill="white" />
    </svg>
  );
}

function PasswordStrength({ password }: { password: string }) {
  const { label, fill, color } = useMemo(() => {
    if (!password || password.length < 8) return { label: "Weak", fill: "20%", color: "bg-[#e4e7ec]" };
    const hasNumber = /\d/.test(password);
    const hasSymbol = /[^a-zA-Z0-9]/.test(password);
    const hasMixedCase = /[a-z]/.test(password) && /[A-Z]/.test(password);
    if (hasNumber && hasSymbol && hasMixedCase) {
      return { label: "Strong", fill: "100%", color: "bg-[#10a94f]" };
    }
    if (hasNumber || hasSymbol || hasMixedCase) return { label: "Medium", fill: "60%", color: "bg-[#f5b700]" };
    return { label: "Weak", fill: "35%", color: "bg-[#f5b700]" };
  }, [password]);

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2">
        <div aria-label={`Password strength: ${label}`} className="h-1 flex-1 overflow-hidden rounded-full bg-[#e4e7ec]">
          <div className={`h-full rounded-full transition-all ${color}`} style={{ width: fill }} />
        </div>
        <span className="text-xs text-[#344054]">{label}</span>
      </div>
      <p className="mt-1 text-[11px] leading-4 text-[#667085]">Must be at least 8 characters with numbers and symbols</p>
    </div>
  );
}

function SignupField({
  label,
  name,
  placeholder,
  type = "text",
  error,
  onChange,
}: {
  label: string;
  name: "name" | "email" | "phone";
  placeholder: string;
  type?: string;
  error?: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}) {
  const inputId = `signup-${name}`;
  const errorId = `${inputId}-error`;

  return (
    <div>
      <label className="block text-sm font-medium text-[#344054]" htmlFor={inputId}>{label}<span aria-hidden="true">*</span></label>
      <input
        aria-describedby={error ? errorId : undefined}
        aria-invalid={Boolean(error)}
        autoComplete={name === "name" ? "name" : name === "email" ? "email" : "tel"}
        className={`mt-2 h-[42px] w-full rounded-md border bg-white px-3 text-sm text-[#344054] outline-none placeholder:text-[#98a2b3] focus:ring-2 focus:ring-[#10a94f]/15 ${error ? "border-[#dc2626] focus:border-[#dc2626]" : "border-[#cfd5df] focus:border-[#10a94f]"}`}
        id={inputId}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        type={type}
      />
      {error ? <p className="mt-1 text-xs text-[#dc2626]" id={errorId}>{error}</p> : null}
    </div>
  );
}

export function SignupForm() {
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionMessage, setActionMessage] = useState("");
  const [registeredUser, setRegisteredUser] = useState<SignupUser | null>(null);
  const { setUser } = useAuth();
  const router = useRouter();

  function clearError(field: keyof FieldErrors) {
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = RegisterSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      rePassword: formData.get("rePassword"),
      phone: formData.get("phone"),
    });

    const nextErrors: FieldErrors = {};
    if (!result.success) {
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (field === "name" || field === "email" || field === "password" || field === "rePassword" || field === "phone") {
          nextErrors[field] ??= issue.message;
        }
      }
    }
    if (!termsAccepted) nextErrors.terms = "You must accept the Terms of Service and Privacy Policy";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setActionMessage("");
    setIsSubmitting(true);
    try {
      const result = await registerAction(formData);
      if (result.success) {
        setRegisteredUser(result.user);
        setActionMessage(`Welcome, ${result.user.name}! Your account has been created.`);
        setUser(result.user);
        router.replace("/");
        router.refresh();
      } else {
        setErrors(result.fieldErrors ?? {});
        setActionMessage(result.message);
      }
    } catch {
      setActionMessage("Unable to create your account right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full rounded-2xl bg-white px-6 py-8 shadow-[0_12px_26px_rgba(16,24,40,0.12)] sm:px-8 sm:py-9 xl:px-6 xl:py-8">
      <header className="text-center">
        <h2 className="text-[28px] font-semibold leading-tight text-[#344054] sm:text-[30px]">Create Your Account</h2>
        <p className="mt-2 text-sm text-[#344054] sm:text-base">Start your fresh journey with us today</p>
      </header>

      {actionMessage ? (
        <p
          className={`mt-5 rounded-md px-3 py-2 text-sm ${registeredUser ? "bg-[#effbf3] text-[#078b4b]" : "bg-[#fff1f1] text-[#b42318]"}`}
          role={registeredUser ? "status" : "alert"}
        >
          {actionMessage}
        </p>
      ) : null}

      <div className="mt-8 grid grid-cols-2 gap-2">
        <button className="inline-flex h-[42px] items-center justify-center gap-2 rounded-md border border-[#cfd5df] text-sm font-semibold text-[#202b3c] hover:bg-[#f9fafb]" type="button"><GoogleMark />Google</button>
        <button className="inline-flex h-[42px] items-center justify-center gap-2 rounded-md border border-[#cfd5df] text-sm font-semibold text-[#202b3c] hover:bg-[#f9fafb]" type="button"><FacebookMark />Facebook</button>
      </div>

      <div className="my-7 flex items-center gap-4 text-sm text-[#344054]">
        <span className="h-px flex-1 bg-[#e4e7ec]" /><span>or</span><span className="h-px flex-1 bg-[#e4e7ec]" />
      </div>

      <form noValidate onSubmit={handleSubmit}>
        <div className="grid gap-5">
          <SignupField
            error={errors.name}
            label="Name"
            name="name"
            onChange={() => clearError("name")}
            placeholder="Ali"
          />
          <SignupField
            error={errors.email}
            label="Email"
            name="email"
            onChange={() => clearError("email")}
            placeholder="ali@example.com"
            type="email"
          />

          <div>
            <label className="block text-sm font-medium text-[#344054]" htmlFor="signup-password">Password<span aria-hidden="true">*</span></label>
            <input
              aria-describedby={errors.password ? "signup-password-error" : undefined}
              aria-invalid={Boolean(errors.password)}
              autoComplete="new-password"
              className={`mt-2 h-[42px] w-full rounded-md border bg-white px-3 text-sm text-[#344054] outline-none placeholder:text-[#98a2b3] focus:ring-2 focus:ring-[#10a94f]/15 ${errors.password ? "border-[#dc2626] focus:border-[#dc2626]" : "border-[#cfd5df] focus:border-[#10a94f]"}`}
              id="signup-password"
              name="password"
              onChange={(event) => { setPassword(event.target.value); clearError("password"); clearError("rePassword"); }}
              placeholder="create a strong password"
              type="password"
              value={password}
            />
            {errors.password ? <p className="mt-1 text-xs text-[#dc2626]" id="signup-password-error">{errors.password}</p> : null}
            <PasswordStrength password={password} />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#344054]" htmlFor="signup-rePassword">Confirm Password<span aria-hidden="true">*</span></label>
            <input
              aria-describedby={errors.rePassword ? "signup-rePassword-error" : undefined}
              aria-invalid={Boolean(errors.rePassword)}
              autoComplete="new-password"
              className={`mt-2 h-[42px] w-full rounded-md border bg-white px-3 text-sm text-[#344054] outline-none placeholder:text-[#98a2b3] focus:ring-2 focus:ring-[#10a94f]/15 ${errors.rePassword ? "border-[#dc2626] focus:border-[#dc2626]" : "border-[#cfd5df] focus:border-[#10a94f]"}`}
              id="signup-rePassword"
              name="rePassword"
              onChange={(event) => { setRePassword(event.target.value); clearError("rePassword"); }}
              placeholder="confirm your password"
              type="password"
              value={rePassword}
            />
            {errors.rePassword ? <p className="mt-1 text-xs text-[#dc2626]" id="signup-rePassword-error">{errors.rePassword}</p> : null}
          </div>

          <SignupField
            error={errors.phone}
            label="Phone Number"
            name="phone"
            onChange={() => clearError("phone")}
            placeholder="01012345678"
            type="tel"
          />
        </div>

        <label className="mt-6 flex items-start gap-3 text-sm leading-5 text-[#344054]">
          <input
            checked={termsAccepted}
            className="mt-0.5 size-4 shrink-0 accent-[#10a94f]"
            onChange={(event) => { setTermsAccepted(event.target.checked); clearError("terms"); }}
            type="checkbox"
          />
          <span>I agree to the <a className="text-[#0aad4a]" href="#terms">Terms of Service</a> and <a className="text-[#0aad4a]" href="#privacy">Privacy Policy</a> <span aria-hidden="true">*</span></span>
        </label>
        {errors.terms ? <p className="mt-1 text-xs text-[#dc2626]">{errors.terms}</p> : null}

        <button className="mt-7 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#10a94f] text-sm font-semibold text-white transition-colors hover:bg-[#0b963f] disabled:cursor-not-allowed disabled:opacity-70" disabled={isSubmitting || Boolean(registeredUser)} type="submit">
          {isSubmitting ? (
            <><span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" /> Creating Account...</>
          ) : (
            <><UserRoundPlus className="size-4" aria-hidden="true" /> {registeredUser ? "Account Created" : "Create My Account"}</>
          )}
        </button>
      </form>

      <div className="mt-4 border-t border-[#edf0f3] pt-8 text-center text-sm text-[#344054]">
        Already have an account? <Link className="font-medium text-[#0aad4a] hover:text-[#078b08]" href="/login">Sign In</Link>
      </div>
    </section>
  );
}
