"use client";

import { Button } from "@/components/ui/button";

export default function ShopError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-[50vh] max-w-6xl flex-col items-center justify-center gap-4 px-6 py-12 text-center">
      <h1 className="text-2xl font-semibold">We couldn’t load the store</h1>
      <p className="max-w-lg text-muted-foreground">
        Please check your connection and try again.
      </p>
      <Button onClick={reset} type="button">
        Try again
      </Button>
    </main>
  );
}
