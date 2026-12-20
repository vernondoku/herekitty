"use client";
import { useState } from "react";
import { packages, type Pkg } from "@/data/site";
import BookButton from "./BookButton";
import CallButton from "./CallButton";

/**
 * Cat grooming estimator. Every price comes straight from the packages in data/site.ts
 * (which mirror the Here Kitty MoeGo storefront). Nothing here is estimated or invented —
 * each service+coat choice resolves to one real package and shows its exact price.
 */

type Svc = "full" | "haircut" | "bath" | "brushout" | "nails";
type Coat = "short" | "long";

const pkg = (slug: string): Pkg => packages.find((p) => p.slug === slug)!;

const SERVICES: { key: Svc; t: string; d: string }[] = [
  { key: "full", t: "Full groom", d: "Bath + haircut" },
  { key: "haircut", t: "Haircut only", d: "Lion or teddy, no bath" },
  { key: "bath", t: "Bath & brush-out", d: "No haircut" },
  { key: "brushout", t: "Brush-out + sani", d: "No bath, no cut" },
  { key: "nails", t: "Just nails", d: "Mani/pedi" },
];
const COATS: { key: Coat; t: string; d: string }[] = [
  { key: "short", t: "Short coat", d: "Domestic shorthair, tabby" },
  { key: "long", t: "Medium / long", d: "Persian, Maine Coon, Himalayan" },
];

function resolve(svc: Svc, coat: Coat): string {
  if (svc === "full") return coat === "long" ? "teddy-bear-glow-up" : "complete-purrrr-package";
  if (svc === "haircut") return "glow-up-haircut";
  if (svc === "bath") return "bath-brushout-sani";
  if (svc === "brushout") return coat === "long" ? "long-coat-brushout" : "short-coat-brushout";
  return "mani-pedi";
}

export default function CatEstimator({ placement = "estimator" }: { placement?: string }) {
  const [svc, setSvc] = useState<Svc>("full");
  const [coat, setCoat] = useState<Coat>("long");
  const p = pkg(resolve(svc, coat));
  const coatMatters = svc === "full";

  const seg = (on: boolean) =>
    `text-left rounded-[14px] border-2 px-3.5 py-3 cursor-pointer transition ${on ? "border-pink bg-pink-tint shadow-[0_6px_18px_rgba(231,88,180,.15)]" : "border-navy/10 bg-white hover:border-navy/25"}`;

  return (
    <div className="grid gap-7 items-start lg:grid-cols-[1.1fr_.9fr]" id="estimate">
      <div className="card p-6 md:p-7">
        <p className="font-display font-bold text-navy text-[17px] mb-3">What does your cat need?</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 mb-6">
          {SERVICES.map((s) => (
            <button type="button" key={s.key} className={seg(svc === s.key)} aria-pressed={svc === s.key} onClick={() => setSvc(s.key)}>
              <strong className="block font-display font-bold text-navy text-[15px]">{s.t}</strong>
              <span className="text-[12.5px] text-ink-soft">{s.d}</span>
            </button>
          ))}
        </div>

        <p className="font-display font-bold text-navy text-[17px] mb-3">Coat length?</p>
        <div className="grid grid-cols-2 gap-2.5">
          {COATS.map((c) => (
            <button type="button" key={c.key} className={seg(coat === c.key)} aria-pressed={coat === c.key} onClick={() => setCoat(c.key)}>
              <strong className="block font-display font-bold text-navy text-[15px]">{c.t}</strong>
              <span className="text-[12.5px] text-ink-soft">{c.d}</span>
            </button>
          ))}
        </div>
        {!coatMatters && (
          <p className="text-[12.5px] text-ink-soft leading-relaxed mt-4 mb-0">This one is a flat price for any coat — coat length only changes the full-groom price.</p>
        )}
      </div>

      <div className="bg-navy text-cream rounded-[22px] p-6 md:p-7 lg:sticky lg:top-24 border-3 border-navy" aria-live="polite">
        <p className="kick !text-cyan-soft m-0">Your estimate</p>
        <div className="disp !text-cream text-[52px] md:text-[56px] mt-1 mb-1">${p.price}</div>
        <span className="inline-block font-display font-bold text-[13px] rounded-full px-3 py-1 mb-3 bg-orange text-navy">Flat rate</span>
        <p className="text-cyan-soft text-[15px] m-0 mb-4 font-bold">{p.name}</p>

        <p className="text-[12px] text-cyan-soft font-bold uppercase tracking-[0.12em] m-0 mb-2">Includes</p>
        <ul className="m-0 mb-4 p-0 list-none flex flex-col gap-1.5 text-[14px]">
          {p.includes.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className="text-orange">✓</span>{x}</li>)}
        </ul>
        {p.about && <p className="text-[13px] text-cyan-soft m-0 mb-4">Takes {p.about}.</p>}

        <div className="bg-orange-soft text-navy rounded-[12px] px-3 py-2.5 text-[13px] leading-snug mb-3">
          <b>Every cat is unique.</b> Amy may adjust the service based on your cat&rsquo;s coat, matting and how they tolerate the groom &mdash; she always talks to you first.
        </div>
        <p className="text-[12.5px] text-cyan-soft leading-relaxed m-0">A non-refundable deposit holds your spot and goes toward the groom. If a groom can&rsquo;t be completed, a $50 travel fee applies instead of the package price.</p>

        <div className="flex flex-wrap gap-2 mt-5">
          <BookButton placement={placement} variant="orange" />
          <CallButton placement={placement} />
        </div>
      </div>
    </div>
  );
}
