"use client";

import { KeyboardEvent, useEffect, useId, useRef, useState } from "react";
import { Loader2, MapPin } from "lucide-react";

interface NominatimAddress {
  city?: string;
  town?: string;
  village?: string;
  suburb?: string;
  neighbourhood?: string;
  county?: string;
  state_district?: string;
  state?: string;
}

interface NominatimResult {
  place_id: number;
  display_name: string;
  name?: string;
  category?: string;
  addresstype?: string;
  address?: NominatimAddress;
}

interface LocationSuggestion {
  id: string;
  primary: string;
  secondary: string;
  value: string;
}

interface LocationAutocompleteInputProps {
  id: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
}

function getPlacePriority(item: NominatimResult): number {
  if (item.category === "place") return 0;
  if (item.category === "boundary") return 1;
  if (item.category === "highway") return 3;
  return 2;
}

function formatSuggestion(item: NominatimResult): LocationSuggestion {
  const addr = item.address;
  const primary =
    item.name ||
    addr?.city ||
    addr?.town ||
    addr?.village ||
    addr?.suburb ||
    addr?.neighbourhood ||
    addr?.state_district ||
    item.display_name.split(",")[0]?.trim() ||
    item.display_name;

  const district = addr?.state_district || addr?.county;
  const state = addr?.state;
  const secondaryParts = [district, state]
    .filter((part): part is string => Boolean(part))
    .filter((part) => part.toLowerCase() !== primary.toLowerCase());

  const uniqueSecondary = Array.from(new Set(secondaryParts));
  const secondary = uniqueSecondary.join(", ") || "India";

  const value =
    state && state.toLowerCase() !== primary.toLowerCase()
      ? `${primary}, ${state}`
      : primary;

  return {
    id: String(item.place_id),
    primary,
    secondary,
    value: value.slice(0, 150),
  };
}

export function LocationAutocompleteInput({
  id,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  ariaInvalid = false,
  ariaDescribedBy,
}: LocationAutocompleteInputProps) {
  const listboxId = useId();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const skipNextFetchRef = useRef(false);

  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    if (skipNextFetchRef.current) {
      skipNextFetchRef.current = false;
      return;
    }

    const query = value.trim();
    if (query.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&limit=5&addressdetails=1&q=${encodeURIComponent(
          query
        )}`;
        const response = await fetch(url, {
          signal: controller.signal,
          headers: {
            Accept: "application/json",
          },
        });

        if (!response.ok) {
          throw new Error("Location lookup failed");
        }

        const rawResults = (await response.json()) as NominatimResult[];
        if (controller.signal.aborted) return;

        const sorted = [...rawResults].sort(
          (a, b) => getPlacePriority(a) - getPlacePriority(b)
        );

        const seen = new Set<string>();
        const formatted: LocationSuggestion[] = [];
        for (const item of sorted) {
          const entry = formatSuggestion(item);
          const dedupeKey = `${entry.primary.toLowerCase()}|${entry.secondary.toLowerCase()}`;
          if (!seen.has(dedupeKey)) {
            seen.add(dedupeKey);
            formatted.push(entry);
          }
        }

        setSuggestions(formatted);
        setIsOpen(formatted.length > 0);
        setActiveIndex(-1);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setSuggestions([]);
        setIsOpen(false);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value]);

  function handleInputChange(nextValue: string) {
    onChange(nextValue);
    if (nextValue.trim().length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      setIsLoading(false);
      setActiveIndex(-1);
    }
  }

  function selectSuggestion(suggestion: LocationSuggestion) {
    skipNextFetchRef.current = true;
    onChange(suggestion.value);
    setSuggestions([]);
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (!isOpen || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      const selected = suggestions[activeIndex];
      if (selected) selectSuggestion(selected);
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <div ref={wrapperRef} className="relative mt-1.5">
      <div className="relative">
        <input
          id={id}
          name={name}
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={isOpen ? listboxId : undefined}
          aria-activedescendant={
            isOpen && activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
          }
          autoComplete="off"
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => {
            if (suggestions.length > 0) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          className="w-full rounded-lg border border-[#CFE0FC] bg-[#F6F9FF] px-3.5 py-2.5 pr-8 text-sm text-[#0B2D71] placeholder:text-slate-400 focus:border-[#0052CC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0052CC]/15"
        />
        {isLoading && (
          <Loader2
            className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-[#0052CC]"
            aria-hidden="true"
          />
        )}
      </div>

      {isOpen && suggestions.length > 0 && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-xl border border-[#CFE0FC] bg-white py-1 shadow-[0_10px_30px_rgba(11,45,113,0.14)]"
        >
          {suggestions.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <li
                key={item.id}
                id={`${listboxId}-opt-${index}`}
                role="option"
                aria-selected={isActive}
                onMouseDown={(e) => {
                  e.preventDefault();
                  selectSuggestion(item);
                }}
                onMouseEnter={() => setActiveIndex(index)}
                className={`flex cursor-pointer items-start gap-2.5 px-3.5 py-2 text-left transition-colors ${
                  isActive ? "bg-[#E8F1FF]" : "bg-white hover:bg-[#E8F1FF]"
                }`}
              >
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]"
                  aria-hidden="true"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-[#0B2D71]">
                    {item.primary}
                  </span>
                  <span className="block truncate text-xs text-slate-600">{item.secondary}</span>
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
