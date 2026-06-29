"use client";

import { Button } from "@/shared/ui/Button";
import { useEffect } from "react";

export default function DashboardError({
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
    <div className="flex items-center justify-center p-12" dir="rtl">
      <div className="text-center">
        <h2 className="text-xl font-bold text-destructive mb-2">حدث خطأ</h2>
        <p className="text-muted-foreground mb-4">حدث خطأ غير متوقع في هذه الصفحة</p>
        <Button onClick={reset}>إعادة المحاولة</Button>
      </div>
    </div>
  );
}
