"use client";

import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/i18n/provider";

/** Search field that reports its value after the user pauses typing. */
export function SearchInput({
  value,
  onChange,
  placeholder,
  delay = 300,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  delay?: number;
}) {
  const { t } = useLanguage();
  const [draft, setDraft] = useState(value);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => setDraft(value), [value]);

  useEffect(() => {
    if (draft === value) return;
    const timer = setTimeout(() => onChangeRef.current(draft.trim()), delay);
    return () => clearTimeout(timer);
  }, [draft, value, delay]);

  return (
    <div className="relative">
      <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" aria-hidden />
      <Input
        type="search"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="pr-11 pl-12 [&::-webkit-search-cancel-button]:hidden"
        maxLength={80}
      />
      {draft && (
        <button
          type="button"
          onClick={() => {
            setDraft("");
            onChange("");
          }}
          className="absolute top-1/2 right-3 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-cream hover:text-ink"
          aria-label={t.common.clearSearch}
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
