"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  Eye,
  EyeOff,
  LockKeyhole,
  MapPin,
  Save,
  Settings,
  UserRound,
  LoaderCircle,
} from "lucide-react";
import type { SignupUser } from "@/features/auth/types";
import { useAuth } from "@/components/auth/auth-provider";
import { updateUserAction } from "@/features/auth/actions/update-user.action";
import { UpdateUserSchema } from "@/features/auth/schemas/update-user.schema";
import { useWishlist } from "@/features/wishlist/wishlist-provider";

function PasswordField({ label, placeholder, hint }: { label: string; placeholder: string; hint?: string }) {
  const [visible, setVisible] = useState(false);
  const id = label.toLowerCase().replaceAll(" ", "-");

  return (
    <div>
      <label className="mb-2 block text-sm text-[#344054]" htmlFor={id}>{label}</label>
      <div className="flex h-[50px] items-center rounded-xl border border-[#dfe4ea] bg-white px-4 focus-within:border-[#10a94f]">
        <input autoComplete="new-password" className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#202b3c] outline-none placeholder:text-[#98a2b3]" id={id} placeholder={placeholder} type={visible ? "text" : "password"} />
        <button aria-label={visible ? `Hide ${label}` : `Show ${label}`} className="grid size-7 place-items-center text-[#98a2b3] hover:text-[#526075]" onClick={() => setVisible((current) => !current)} type="button">
          {visible ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
        </button>
      </div>
      {hint ? <p className="mt-1.5 text-xs text-[#667085]">{hint}</p> : null}
    </div>
  );
}

function AccountNavigation() {
  return (
    <aside className="h-fit overflow-hidden rounded-2xl border border-[#edf0f3] bg-white shadow-[0_1px_3px_rgba(16,24,40,.08)]">
      <h2 className="border-b border-[#edf0f3] px-4 py-4 text-sm font-semibold text-[#172033]">My Account</h2>
      <nav aria-label="Account navigation" className="p-2">
        <Link className="flex h-12 items-center gap-3 rounded-xl px-3 text-sm text-[#596579] transition-colors hover:bg-[#f8fafb]" href="/account/addresses">
          <span className="grid size-9 place-items-center rounded-lg bg-[#f2f4f7] text-[#667085]"><MapPin className="size-4" aria-hidden="true" /></span>
          <span className="flex-1">My Addresses</span><ChevronRight className="size-4 text-[#98a2b3]" aria-hidden="true" />
        </Link>
        <Link aria-current="page" className="mt-1 flex h-12 items-center gap-3 rounded-xl bg-[#effbf3] px-3 text-sm font-medium text-[#078b43]" href="/account/settings">
          <span className="grid size-9 place-items-center rounded-lg bg-[#1cbd62] text-white"><Settings className="size-4" aria-hidden="true" /></span>
          <span className="flex-1">Settings</span><ChevronRight className="size-4 text-[#10a94f]" aria-hidden="true" />
        </Link>
      </nav>
    </aside>
  );
}

function ProfileInformation({ user }: { user: SignupUser }) {
  const { setUser } = useAuth();
  const { notify } = useWishlist();
  const router = useRouter();
  const [values, setValues] = useState({ name: user.name, email: user.email, phone: user.phone ?? "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<"name" | "email" | "phone", string>>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const parsed = UpdateUserSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    });

    if (!parsed.success) {
      const nextErrors: Partial<Record<"name" | "email" | "phone", string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if ((field === "name" || field === "email" || field === "phone") && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setFormError("Please check the highlighted profile fields.");
      return;
    }

    setFieldErrors({});
    setFormError("");
    setIsSubmitting(true);
    try {
      const result = await updateUserAction(formData);
      if (result.success && result.unchanged) {
        setFormError("");
        setStatusMessage(result.message);
        return;
      }
      if (!result.success) {
        setFieldErrors(result.fieldErrors ?? {});
        setFormError(result.message);
        notify(result.message, "error");
        return;
      }

      setUser(result.user);
      setValues({ name: result.user.name, email: result.user.email, phone: result.user.phone ?? "" });
      notify(result.message, "success");
      router.refresh();
    } catch {
      const message = "Unable to update your profile right now. Please try again.";
      setFormError(message);
      notify(message, "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="overflow-hidden rounded-3xl border border-[#edf0f3] bg-white shadow-[0_1px_3px_rgba(16,24,40,.08)]">
      <div className="p-5 sm:p-7 lg:p-8">
        <div className="mb-6 flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-2xl bg-[#dcfce8] text-[#0b9f4b]"><UserRound className="size-6 fill-current" aria-hidden="true" /></span>
          <span><h2 className="font-semibold text-[#172033]">Profile Information</h2><p className="mt-1 text-sm text-[#667085]">Update your personal details</p></span>
        </div>

        <form className="space-y-5" noValidate onSubmit={handleSubmit}>
          {formError ? <p className="rounded-lg bg-[#fff1f1] px-3 py-2 text-sm text-[#b42318]" role="alert">{formError}</p> : null}
          {statusMessage ? <p className="rounded-lg bg-[#effbf3] px-3 py-2 text-sm text-[#078b43]" role="status">{statusMessage}</p> : null}
          <div>
            <label className="mb-2 block text-sm text-[#344054]" htmlFor="profile-name">Full Name</label>
            <input aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "profile-name-error" : undefined} className={`h-[50px] w-full rounded-xl border bg-white px-4 text-sm text-[#202b3c] outline-none placeholder:text-[#98a2b3] focus:border-[#10a94f] ${fieldErrors.name ? "border-[#dc2626]" : "border-[#dfe4ea]"}`} id="profile-name" name="name" onChange={(event) => { setValues((current) => ({ ...current, name: event.target.value })); setFieldErrors((current) => ({ ...current, name: undefined })); }} value={values.name} />
            {fieldErrors.name ? <p className="mt-1 text-xs text-[#dc2626]" id="profile-name-error">{fieldErrors.name}</p> : null}
          </div>
          <div>
            <label className="mb-2 block text-sm text-[#344054]" htmlFor="profile-email">Email Address</label>
            <input aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "profile-email-error" : undefined} className={`h-[50px] w-full rounded-xl border bg-white px-4 text-sm text-[#202b3c] outline-none placeholder:text-[#98a2b3] focus:border-[#10a94f] ${fieldErrors.email ? "border-[#dc2626]" : "border-[#dfe4ea]"}`} id="profile-email" name="email" onChange={(event) => { setValues((current) => ({ ...current, email: event.target.value })); setFieldErrors((current) => ({ ...current, email: undefined })); }} type="email" value={values.email} />
            {fieldErrors.email ? <p className="mt-1 text-xs text-[#dc2626]" id="profile-email-error">{fieldErrors.email}</p> : null}
          </div>
          <div>
            <label className="mb-2 block text-sm text-[#344054]" htmlFor="profile-phone">Phone Number</label>
            <input aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? "profile-phone-error" : undefined} className={`h-[50px] w-full rounded-xl border bg-white px-4 text-sm text-[#202b3c] outline-none placeholder:text-[#98a2b3] focus:border-[#10a94f] ${fieldErrors.phone ? "border-[#dc2626]" : "border-[#dfe4ea]"}`} id="profile-phone" name="phone" onChange={(event) => { setValues((current) => ({ ...current, phone: event.target.value })); setFieldErrors((current) => ({ ...current, phone: undefined })); }} placeholder="01xxxxxxxxx" type="tel" value={values.phone} />
            {fieldErrors.phone ? <p className="mt-1 text-xs text-[#dc2626]" id="profile-phone-error">{fieldErrors.phone}</p> : null}
          </div>
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#10a94f] px-6 text-sm font-semibold text-white shadow-[0_4px_8px_rgba(16,169,79,.2)] transition-colors hover:bg-[#0b963f] disabled:cursor-not-allowed disabled:opacity-60" disabled={isSubmitting} type="submit">{isSubmitting ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Save className="size-4" aria-hidden="true" />}{isSubmitting ? "Saving..." : "Save Changes"}</button>
        </form>
      </div>

      <div className="bg-[#f8f9fb] px-5 py-6 sm:px-7 lg:px-8">
        <h3 className="text-sm font-semibold text-[#172033]">Account Information</h3>
        <dl className="mt-4 space-y-3 text-sm">
          <div className="flex items-center justify-between gap-4"><dt className="text-[#667085]">User ID</dt><dd className="text-[#667085]">—</dd></div>
          <div className="flex items-center justify-between gap-4"><dt className="text-[#667085]">Role</dt><dd><span className="rounded-lg bg-[#dcfce8] px-3 py-1.5 text-xs font-medium capitalize text-[#078b43]">{user.role}</span></dd></div>
        </dl>
      </div>
    </section>
  );
}

function ChangePassword() {
  return (
    <section className="rounded-3xl border border-[#edf0f3] bg-white p-5 shadow-[0_1px_3px_rgba(16,24,40,.08)] sm:p-7 lg:p-8">
      <div className="mb-6 flex items-center gap-4">
        <span className="grid size-14 place-items-center rounded-2xl bg-[#fff1c2] text-[#e87800]"><LockKeyhole className="size-6 fill-current" aria-hidden="true" /></span>
        <span><h2 className="font-semibold text-[#172033]">Change Password</h2><p className="mt-1 text-sm text-[#667085]">Update your account password</p></span>
      </div>
      <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
        <PasswordField label="Current Password" placeholder="Enter your current password" />
        <PasswordField label="New Password" hint="Must be at least 6 characters" placeholder="Enter your new password" />
        <PasswordField label="Confirm New Password" placeholder="Confirm your new password" />
        <button className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#e87800] px-6 text-sm font-semibold text-white shadow-[0_4px_8px_rgba(232,120,0,.2)] transition-colors hover:bg-[#d16b00]" type="submit"><LockKeyhole className="size-4" aria-hidden="true" /> Change Password</button>
      </form>
    </section>
  );
}

export function ProfileSettingsContent({ user }: { user: SignupUser }) {
  return (
    <>
      <section className="bg-gradient-to-r from-[#11ad52] to-[#35d874] text-white">
        <div className="freshcart-container py-8 sm:py-10 lg:py-11">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-white/85"><Link className="hover:text-white" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-white">My Account</span></nav>
          <div className="flex items-center gap-4">
            <span className="grid size-16 place-items-center rounded-2xl border border-white/15 bg-white/20 text-white shadow-sm"><UserRound className="size-8 fill-current" aria-hidden="true" /></span>
            <span><h1 className="text-2xl font-bold sm:text-[30px]">My Account</h1><p className="mt-1 max-w-md text-sm leading-6 text-white/90 sm:text-base">Manage your addresses and account settings</p></span>
          </div>
        </div>
      </section>

      <main className="min-h-[60vh] bg-[#fcfdfd]">
        <div className="freshcart-container grid gap-6 py-8 sm:py-9 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-8 lg:py-9">
          <AccountNavigation />
          <div className="min-w-0">
            <header className="mb-5">
              <h2 className="text-xl font-bold text-[#172033]">Account Settings</h2>
              <p className="mt-1 text-sm text-[#667085]">Update your profile information and change your password</p>
            </header>
            <div className="space-y-6">
              <ProfileInformation user={user} />
              <ChangePassword />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
