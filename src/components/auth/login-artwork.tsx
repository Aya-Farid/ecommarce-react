import Image from "next/image";
import { Clock, ShieldCheck, Truck } from "lucide-react";

export function LoginArtwork() {
  return (
    <div className="mx-auto w-full">
      <div className="relative aspect-[1.6] w-full overflow-hidden">
        <Image
          alt="A shopping cart filled with fresh produce"
          className="object-contain"
          fill
          priority
          sizes="(min-width: 1280px) min(32.1vw, 620px), 0px"
          src="/images/auth/login-cart.png"
        />
      </div>

      <div className="mt-5 text-center xl:mt-[min(1.04vw,20px)]">
        <h2 className="text-[26px] font-bold leading-tight tracking-[-0.02em] text-[#202b3c] sm:text-[30px] xl:text-[min(1.56vw,30px)]">
          FreshCart - Your One-Stop Shop for Fresh Products
        </h2>
        <p className="mx-auto mt-4 max-w-[580px] text-base leading-6 text-[#526075] sm:text-lg xl:mt-[min(.83vw,16px)] xl:text-[min(.94vw,18px)] xl:leading-[1.5]">
          Join thousands of happy customers who trust FreshCart for their daily grocery needs
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-[#667085] xl:mt-[min(1.04vw,20px)] xl:gap-x-[min(1.46vw,28px)] xl:gap-y-[min(.625vw,12px)] xl:text-[min(.73vw,14px)]">
          <span className="inline-flex items-center"><Truck className="mr-2 size-4 text-[#10a94f] xl:mr-[min(.42vw,8px)] xl:size-[min(.83vw,16px)]" aria-hidden="true" />Free Delivery</span>
          <span className="inline-flex items-center"><ShieldCheck className="mr-2 size-4 text-[#10a94f] xl:mr-[min(.42vw,8px)] xl:size-[min(.83vw,16px)]" aria-hidden="true" />Secure Payment</span>
          <span className="inline-flex items-center"><Clock className="mr-2 size-4 text-[#10a94f] xl:mr-[min(.42vw,8px)] xl:size-[min(.83vw,16px)]" aria-hidden="true" />24/7 Support</span>
        </div>
      </div>
    </div>
  );
}
