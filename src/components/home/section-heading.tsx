import { cn } from "@/lib/utils";

export function HomeSectionHeading({
  first,
  accent,
  href,
  linkLabel,
  className = "",
}: {
  first: string;
  accent: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-8 flex flex-wrap items-center justify-between gap-4", className)}>
      <h2 className="flex items-center gap-3 text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[#202b3c] sm:text-2xl">
        <span className="h-7 w-[5px] rounded-full bg-[#00b96b]" aria-hidden="true" />
        {first} <span className="-ml-2 text-[#00a85a]">{accent}</span>
      </h2>
      {href && linkLabel ? (
        <a href={href} className="inline-flex items-center gap-2 text-xs font-medium text-[#00a85a] hover:text-[#078b08]">
          {linkLabel}<span aria-hidden="true">→</span>
        </a>
      ) : null}
    </div>
  );
}

