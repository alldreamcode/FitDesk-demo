"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type ClientOption = { id: number; full_name: string };

export default function ClientIdInput({
  initial,
  clients = [],
}: {
  initial: string;
  clients?: ClientOption[];
}) {
  const [value, setValue] = useState(initial);
  const [filter, setFilter] = useState(""); // only set while the user is typing
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isValid = clients.some((c) => String(c.id) === value);
  
  // update the URL (and therefore the table) shortly after the value changes
  useEffect(() => {
    // empty clears the table, anything else must be a real client id
    if (value !== "" && !isValid) return;

    const timer = setTimeout(() => {
        const current = searchParams.get("client") ?? "";
        if (current === value) return;

        const params = new URLSearchParams(searchParams.toString());
        if (value) params.set("client", value);
        else params.delete("client");

        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }, 300);
    return () => clearTimeout(timer);
    }, [value, isValid, searchParams, pathname, router]);

  // close the list when clicking outside
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const visible = filter
    ? clients.filter((c) => String(c.id).startsWith(filter))
    : clients;

  const selectedName = clients.find((c) => String(c.id) === value)?.full_name;

  return (
    <div ref={boxRef} className="relative inline-block text-sm">
      <label className="flex items-center gap-3">
        Client
        <input
          type="text"
          inputMode="numeric"
          maxLength={9}
          value={value}
          placeholder="Type an ID or pick a client"
          onFocus={() => {
            setFilter("");
            setOpen(true);
          }}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            setValue(digits);
            setFilter(digits);
            setOpen(true);
          }}
          className="w-64 rounded border border-white/10 bg-transparent px-2 py-1"
        />
        {selectedName && <span className="text-gray-400">{selectedName}</span>}
      </label>

      {open && (
        <ul className="absolute z-10 mt-1 max-h-64 w-80 overflow-auto rounded border border-white/10 bg-[#141414] shadow-lg">
          {visible.length === 0 ? (
            <li className="px-3 py-2 text-gray-400">No matching clients</li>
          ) : (
            visible.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    setValue(String(c.id));
                    setFilter("");
                    setOpen(false);
                  }}
                  className="flex w-full gap-3 px-3 py-2 text-left hover:bg-white/10"
                >
                  <span className="w-10 text-gray-400">{c.id}</span>
                  <span>{c.full_name}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}