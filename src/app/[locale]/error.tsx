"use client";

import { Button } from "@/shared/ui/Button";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center" dir="rtl">
      <div className="text-center px-4">
        <h1 className="text-4xl font-bold text-destructive mb-4">حدث خطأ</h1>
        <p className="text-muted-foreground mb-8">عذراً، حدث خطأ غير متوقع. حاول مرة أخرى.</p>
        <Button onClick={reset}>حاول مرة أخرى</Button>
      </div>
    </div>
  );
}
