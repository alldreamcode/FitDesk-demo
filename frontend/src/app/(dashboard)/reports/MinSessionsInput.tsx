"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function MinSessionsInput({ initial }: { initial: string }) {
  const [value, setValue] = useState(initial);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const timer = setTimeout(() => {
      const current = searchParams.get("min") ?? "";
      if (current === value) return;

      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set("min", value);
      else params.delete("min");

      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }, 400); // wait 400ms after the last keystroke

    return () => clearTimeout(timer);
  }, [value, searchParams, pathname, router]);

  return (
    <label className="flex items-center gap-3 text-sm">
      Minimum sessions
      <input
        type="text"
        inputMode="numeric"
        maxLength={4}
        value={value}
        onChange={(e) => setValue(e.target.value.replace(/\D/g, ""))}
        placeholder="6"
        className="w-24 rounded border border-white/10 bg-transparent px-2 py-1"
      />
    </label>
  );
}