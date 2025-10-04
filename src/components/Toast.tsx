"use client";
import { useEffect, useState } from "react";

export function Toast() {
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    function handler(e: CustomEvent<string>) { setMsg(e.detail); setTimeout(()=>setMsg(null), 2500); }
    // @ts-ignore
    window.addEventListener("smartday:toast", handler as any);
    return () => {
      // @ts-ignore
      window.removeEventListener("smartday:toast", handler as any);
    };
  }, []);
  if (!msg) return null;
  return (
    <div className="fixed bottom-4 right-4 px-4 py-2 rounded shadow bg-black text-white text-sm">{msg}</div>
  );
}

export function showToast(message: string) {
  // @ts-ignore
  window.dispatchEvent(new CustomEvent("smartday:toast", { detail: message }));
}
