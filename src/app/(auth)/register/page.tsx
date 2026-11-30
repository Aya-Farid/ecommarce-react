import { AuthMobileHeader } from "@/components/auth/auth-mobile-header";
import { SignupForm } from "@/components/auth/signup-form";
import { SignupIntro } from "@/components/auth/signup-intro";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function RegisterPage() {
  return (
    <>
      <AuthMobileHeader />
      <div className="hidden md:block"><SiteHeader /></div>

      <main className="flex-1 bg-white py-12 sm:py-14 xl:py-[58px]">
        <div className="mx-auto grid w-[calc(100%-36px)] items-start gap-12 xl:w-[min(66.7vw,1280px)] xl:grid-cols-2 xl:gap-[min(2.5vw,48px)]">
          <SignupIntro />
          <SignupForm />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
