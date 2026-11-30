"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { loginAction } from "@/features/auth/actions/login.action";
import { LoginSchema, type LoginFormValues } from "@/features/auth/schemas/login.schema";

function GoogleMark() {
  return <span aria-hidden="true" className="text-[21px] font-bold leading-none text-[#ea4335] xl:text-[min(1.1vw,21px)]">G</span>;
}

function FacebookMark() {
  return (
    <svg aria-hidden="true" className="size-[19px]" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" fill="#1877f2" />
      <path d="M13.7 20v-7h2.35l.35-2.73H13.7V8.53c0-.79.22-1.33 1.36-1.33h1.45V4.76c-.25-.03-1.12-.11-2.13-.11-2.1 0-3.54 1.28-3.54 3.64v1.98H8.46V13h2.38v7h2.86Z" fill="white" />
    </svg>
  );
}

function safeRedirectTo(path: string | undefined) {
  if (!path) return "/";
  try {
    const target = new URL(path, window.location.origin);
    if (target.origin !== window.location.origin) return "/";
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return "/";
  }
}

export function LoginForm({ redirectTo }: { redirectTo?: string }) {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormValues, string>>>({});
  const [formError, setFormError] = useState("");
  const { setUser } = useAuth();
  const router = useRouter();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const parsed = LoginSchema.safeParse({
      email: formData.get("email"),
      password: formData.get("password"),
    });
    if (!parsed.success) {
      const fieldErrors: Partial<Record<keyof LoginFormValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if ((field === "email" || field === "password") && !fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setFormError("");
      return;
    }

    setErrors({});
    setFormError("");
    setIsSubmitting(true);
    try {
      const result = await loginAction(formData);
      if (!result.success) {
        setErrors(result.fieldErrors ?? {});
        setFormError(result.message);
        return;
      }

      setUser(result.user);
      router.replace(safeRedirectTo(redirectTo));
      router.refresh();
    } catch {
      setFormError("Unable to sign in right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full rounded-2xl bg-white px-6 py-8 shadow-[0_14px_32px_rgba(16,24,40,0.12)] sm:px-10 sm:py-9 xl:rounded-[min(.83vw,16px)] xl:px-[7.75%] xl:py-[min(2.5vw,48px)]">
      <div className="text-center">
        <p className="text-[30px] font-bold leading-tight tracking-[-0.04em] sm:text-[32px] xl:text-[min(1.67vw,32px)]">
          <span className="text-[#10a94f]">Fresh</span><span className="text-[#202b3c]">Cart</span>
        </p>
        <h1 className="mt-3 text-[22px] font-bold leading-tight text-[#202b3c] sm:text-2xl xl:mt-[min(.625vw,12px)] xl:text-[min(1.25vw,24px)]">Welcome Back!</h1>
        <p className="mt-2 text-sm leading-5 text-[#526075] sm:text-base xl:mt-[min(.42vw,8px)] xl:text-[min(.84vw,16px)] xl:leading-[1.35]">Sign in to continue your fresh shopping experience</p>
      </div>

      {formError ? <p className="mt-5 rounded-md bg-[#fff1f1] px-3 py-2 text-sm text-[#b42318]" role="alert">{formError}</p> : null}

      <div className="mt-7 grid gap-3 xl:mt-[min(1.46vw,28px)] xl:gap-[min(.73vw,14px)]">
        <button className="inline-flex h-[52px] items-center justify-center gap-3 rounded-xl border-2 border-[#e3e6eb] bg-white text-sm font-medium text-[#334155] transition-colors hover:bg-[#f9fafb] xl:h-[min(2.71vw,52px)] xl:gap-[min(.625vw,12px)] xl:rounded-[min(.625vw,12px)] xl:border-[1.3px] xl:text-[min(.73vw,14px)]" type="button"><GoogleMark /> Continue with Google</button>
        <button className="inline-flex h-[52px] items-center justify-center gap-3 rounded-xl border-2 border-[#e3e6eb] bg-white text-sm font-medium text-[#334155] transition-colors hover:bg-[#f9fafb] xl:h-[min(2.71vw,52px)] xl:gap-[min(.625vw,12px)] xl:rounded-[min(.625vw,12px)] xl:border-[1.3px] xl:text-[min(.73vw,14px)]" type="button"><FacebookMark /> Continue with Facebook</button>
      </div>

      <div className="my-6 flex items-center gap-4 text-xs font-medium text-[#667085] xl:my-[min(1.25vw,24px)] xl:gap-[min(.83vw,16px)] xl:text-[min(.625vw,12px)]">
        <span className="h-px flex-1 bg-[#e8ebef]" /><span className="whitespace-nowrap">OR CONTINUE WITH EMAIL</span><span className="h-px flex-1 bg-[#e8ebef]" />
      </div>

      <form noValidate onSubmit={handleSubmit}>
        <label className="block text-xs font-semibold text-[#344054] xl:text-[min(.625vw,12px)]" htmlFor="login-email">Email Address</label>
        <div className={`mt-2 flex h-[52px] items-center gap-3 rounded-xl border-2 bg-white px-4 focus-within:border-[#10a94f] xl:mt-[min(.42vw,8px)] xl:h-[min(2.71vw,52px)] xl:gap-[min(.625vw,12px)] xl:rounded-[min(.625vw,12px)] xl:border-[1.3px] xl:px-[min(.83vw,16px)] ${errors.email ? "border-[#dc2626]" : "border-[#e3e6eb]"}`}>
          <Mail className="size-[17px] shrink-0 fill-[#98a2b3] text-[#98a2b3] xl:size-[min(.885vw,17px)]" aria-hidden="true" />
          <input aria-describedby={errors.email ? "login-email-error" : undefined} aria-invalid={Boolean(errors.email)} autoComplete="email" className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#202b3c] outline-none placeholder:text-[#98a2b3] xl:text-[min(.73vw,14px)]" id="login-email" name="email" onChange={() => setErrors((current) => ({ ...current, email: undefined }))} placeholder="Enter your email" type="email" />
        </div>
        {errors.email ? <p className="mt-1 text-xs text-[#dc2626]" id="login-email-error">{errors.email}</p> : null}

        <div className="mt-6 flex items-center justify-between gap-3 xl:mt-[min(1.25vw,24px)] xl:gap-[min(.625vw,12px)]">
          <label className="text-xs font-semibold text-[#344054] xl:text-[min(.625vw,12px)]" htmlFor="login-password">Password</label>
          <button className="text-xs font-medium text-[#0aad0a] hover:text-[#078b08] xl:text-[min(.625vw,12px)]" type="button">Forgot Password?</button>
        </div>
        <div className={`mt-2 flex h-[52px] items-center gap-3 rounded-xl border-2 bg-white px-4 focus-within:border-[#10a94f] xl:mt-[min(.42vw,8px)] xl:h-[min(2.71vw,52px)] xl:gap-[min(.625vw,12px)] xl:rounded-[min(.625vw,12px)] xl:border-[1.3px] xl:px-[min(.83vw,16px)] ${errors.password ? "border-[#dc2626]" : "border-[#e3e6eb]"}`}>
          <LockKeyhole className="size-[17px] shrink-0 fill-[#98a2b3] text-[#98a2b3] xl:size-[min(.885vw,17px)]" aria-hidden="true" />
          <input aria-describedby={errors.password ? "login-password-error" : undefined} aria-invalid={Boolean(errors.password)} autoComplete="current-password" className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#202b3c] outline-none placeholder:text-[#98a2b3] xl:text-[min(.73vw,14px)]" id="login-password" name="password" onChange={() => setErrors((current) => ({ ...current, password: undefined }))} placeholder="Enter your password" type={showPassword ? "text" : "password"} />
          <button aria-label={showPassword ? "Hide password" : "Show password"} className="grid size-6 shrink-0 place-items-center text-[#98a2b3] hover:text-[#526075] xl:size-[min(1.25vw,24px)]" onClick={() => setShowPassword((visible) => !visible)} type="button">{showPassword ? <EyeOff className="size-[18px] xl:size-[min(.94vw,18px)]" aria-hidden="true" /> : <Eye className="size-[18px] xl:size-[min(.94vw,18px)]" aria-hidden="true" />}</button>
        </div>
        {errors.password ? <p className="mt-1 text-xs text-[#dc2626]" id="login-password-error">{errors.password}</p> : null}

        <label className="mt-5 inline-flex items-center gap-3 text-xs text-[#344054] xl:mt-[min(1.04vw,20px)] xl:gap-[min(.625vw,12px)] xl:text-[min(.625vw,12px)]">
          <input className="size-4 rounded border-[#98a2b3] accent-[#10a94f] xl:size-[min(.83vw,16px)]" name="rememberMe" type="checkbox" /> Keep me signed in
        </label>

        <button className="mt-5 inline-flex h-[52px] w-full items-center justify-center rounded-xl bg-[#10a94f] text-base font-semibold text-white shadow-[0_6px_12px_rgba(16,169,79,0.16)] transition-colors hover:bg-[#0b963f] disabled:cursor-not-allowed disabled:opacity-70 xl:mt-[min(1.04vw,20px)] xl:h-[min(2.71vw,52px)] xl:rounded-[min(.625vw,12px)] xl:text-[min(.83vw,16px)]" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="mt-7 border-t border-[#edf0f3] pt-5 text-center text-sm text-[#526075] xl:mt-[min(1.46vw,28px)] xl:pt-[min(1.04vw,20px)] xl:text-[min(.73vw,14px)]">
        New to FreshCart?<Link className="ml-2 font-semibold text-[#0aad0a] hover:text-[#078b08]" href="/register">Create an account</Link>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4 text-[10px] text-[#667085] sm:gap-6 sm:text-[11px] xl:mt-[min(1.25vw,24px)] xl:gap-[min(1.25vw,24px)] xl:text-[min(.57vw,11px)]">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><LockKeyhole className="size-3.5 fill-current xl:size-[min(.73vw,14px)]" aria-hidden="true" /> SSL Secured</span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><UsersIcon /> 50K+ Users</span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap"><StarIcon /> 4.9 Rating</span>
      </div>
    </section>
  );
}

function UsersIcon() {
  return <svg aria-hidden="true" className="size-3.5 fill-current" viewBox="0 0 20 20"><path d="M7.2 9.2a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Zm5.6-.4a2.6 2.6 0 1 0 0-5.2m-5.6 7c-3.2 0-5.8 1.7-5.8 3.8v2h11.6v-2c0-2.1-2.6-3.8-5.8-3.8Zm5.4.3c2.2.3 3.8 1.6 3.8 3.3v2h-2.3" /></svg>;
}

function StarIcon() {
  return <svg aria-hidden="true" className="size-3.5 fill-current" viewBox="0 0 20 20"><path d="m10 1.8 2.5 5.1 5.6.8-4.1 4 .97 5.6L10 14.65l-4.97 2.62L6 11.7l-4.1-4 5.6-.8L10 1.8Z" /></svg>;
}
