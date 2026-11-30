import { AuthMobileHeader } from "@/components/auth/auth-mobile-header";
import { LoginForm } from "@/components/auth/login-form";
import { LoginArtwork } from "@/components/auth/login-artwork";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const callbackUrl = params.callbackUrl;
  const redirectTo = Array.isArray(callbackUrl) ? callbackUrl[0] : callbackUrl;

  return (
    <>
      <AuthMobileHeader />
      <div className="hidden md:block"><SiteHeader /></div>

      <main className="flex flex-1 items-center bg-white py-10 sm:py-12 xl:min-h-[min(50vw,960px)] xl:py-[min(3.33vw,64px)]">
        <div className="mx-auto grid w-[calc(100%-32px)] items-center gap-10 xl:w-[min(68.5vw,1280px)] xl:grid-cols-2 xl:gap-[min(2.5vw,48px)]">
          <div className="hidden lg:block">
            <LoginArtwork />
          </div>
          <div className="mx-auto w-full max-w-[620px]">
            <LoginForm redirectTo={redirectTo} />
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
