"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function VerifyLiveSync({ certId }: { certId: string }) {
  const router = useRouter();

  useEffect(() => {
    const refreshView = () => {
      if (document.visibilityState === "visible") {
        router.refresh();
      }
    };

    window.addEventListener("focus", refreshView);
    document.addEventListener("visibilitychange", refreshView);

    const channel = supabase
      .channel(`verify-sync-${certId}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "certificates" },
        () => router.refresh()
      )
      .subscribe();

    return () => {
      window.removeEventListener("focus", refreshView);
      document.removeEventListener("visibilitychange", refreshView);
      supabase.removeChannel(channel);
    };
  }, [certId, router]);

  return null;
}
