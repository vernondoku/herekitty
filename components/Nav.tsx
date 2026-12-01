"use client";
import Link from "next/link";
import { useState } from "react";
import { nav, site } from "@/data/site";
import BookButton from "./BookButton";
import Peek from "./Peek";

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-cyan border-b-4 border-navy relative overflow-hidden">
      <Peek dur={14} delay={6} className="right-[30%] bottom-0 w-[70px] h-[40px] hidden lg:block" label="Here Kitty cat peeking up from the menu bar" />
      <div className="wrap flex items-center justify-between gap-4 py-2.5">
        <Link href="/" className="flex items-center gap-3 no-underline" aria-label="Here Kitty home">
          <img src="/media/logo-sm.png" alt="" width="52" height="60" className="w-[46px] h-auto md:w-[52px]" />
          <span className="font-display font-bold text-navy text-[20px] leading-none tracking-wide">HERE KITTY</span>
          <span className="hidden lg:inline-flex chip bg-orange text-[12px] py-1">Mobile cat grooming · KC</span>
        </Link>
        <nav aria-label="Main" className="hidden md:flex items-center gap-6 font-bold text-[15px] text-navy">
          {nav.map((n) => <Link key={n.href} href={n.href} className="no-underline hover:text-pink-dark">{n.label}</Link>)}
          <BookButton placement="nav" className="btn-sm" />
        </nav>
        <button type="button" className="md:hidden btn btn-cream btn-sm px-3" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
          <span className="sr-only">Menu</span>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        </button>
      </div>
      {open && (
        <nav id="mnav" aria-label="Main" className="md:hidden border-t-4 border-navy bg-cream">
          <div className="wrap py-3 flex flex-col gap-1 font-bold text-navy text-[17px]">
            {nav.map((n) => <Link key={n.href} href={n.href} className="no-underline py-2.5 border-b border-navy/10" onClick={() => setOpen(false)}>{n.label}</Link>)}
            <div className="flex gap-3 pt-3 pb-1 flex-wrap"><BookButton placement="nav_mobile" /><a href={site.phoneHref} className="btn btn-orange">Call</a></div>
          </div>
        </nav>
      )}
    </header>
  );
}
