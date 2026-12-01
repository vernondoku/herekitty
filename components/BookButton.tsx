"use client";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { bookingUrl, track } from "@/lib/tracking";

type Props = { placement: string; children?: React.ReactNode; variant?: "pink" | "orange" | "cream" | "navy"; className?: string };

/** Every "Book" button. Fires booking_funnel_entry with its placement and carries attribution to MoeGo. */
export default function BookButton({ placement, children = "Book cat grooming", variant = "pink", className = "" }: Props) {
  const [href, setHref] = useState(site.booking);
  useEffect(() => { setHref(bookingUrl(placement)); }, [placement]);
  return (
    <a href={href} target="_blank" rel="noopener" className={`btn btn-${variant} ${className}`} onClick={() => track("booking_funnel_entry", { placement, service: "cat" })}>
      {children}
      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
    </a>
  );
}
