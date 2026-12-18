import Link from "next/link";
import BookButton from "./BookButton";
import CallButton from "./CallButton";
import Peek from "./Peek";
import Img from "./Img";
import { gallery } from "@/data/gallery";
import { site, packages, reviews, policies, type Pkg } from "@/data/site";

/* ---------- small bits ---------- */
export function Kick({ children, light }: { children: React.ReactNode; light?: boolean }) { return <p className={`kick m-0 mb-2 ${light ? "text-orange" : ""}`}>{children}</p>; }
export function Stars() { return <span aria-label="5 stars" className="text-orange tracking-[3px] text-[18px]">★★★★★</span>; }

const icons: Record<string, React.ReactNode> = {
  van: <path d="M1 7h13v10H1zM14 10h4l4 4v3h-8z M5 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm13 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />,
  cat: <path d="M12 5c-3 0-4 2-4 4v2l-3-3v7c0 3 3 5 7 5s7-2 7-5V8l-3 3V9c0-2-1-4-4-4zM9 13h.01M15 13h.01" />,
  home: <path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  calendar: <path d="M3 5h18v16H3zM3 10h18M8 3v4M16 3v4" />,
  bath: <path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0M7 21v-1M17 21v-1" />,
  heart: <path d="M20 8.5a4.5 4.5 0 0 0-8-2.8A4.5 4.5 0 0 0 4 8.5c0 5 8 10.5 8 10.5s8-5.5 8-10.5z" />,
};
export function Icon({ name }: { name: string }) {
  return <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>;
}

/* ---------- button row with a cat peeking from behind the first button ---------- */
export function PeekButtons({ children, delay = 1.2, dur = 8 }: { children: React.ReactNode; delay?: number; dur?: number }) {
  return (
    <div className="relative inline-flex flex-wrap gap-3 pt-10">
      <Peek delay={delay} dur={dur} className="left-6 top-0 w-[96px] h-[54px] z-0" label="Here Kitty cat peeking from behind the button" />
      <div className="relative z-10 flex flex-wrap gap-3">{children}</div>
    </div>
  );
}

/* ---------- hero with the van video ---------- */
export function Hero({ kick, title, blurb, placement, video = true }: { kick: string; title: React.ReactNode; blurb: string; placement: string; video?: boolean }) {
  return (
    <section className="relative bg-pink-deep overflow-hidden">
      <div className="wrap grid lg:grid-cols-2 gap-8 lg:gap-12 items-end pt-14 md:pt-20">
        <div className="pb-12 lg:pb-20">
          <p className="rise d1 m-0 mb-4 inline-flex items-center gap-2 font-display font-bold uppercase tracking-[0.12em] text-[12px] text-navy bg-orange border-3 border-navy rounded-full px-4 py-2"><Icon name="van" />{kick}</p>
          <h1 className="rise d2 disp text-cream text-[44px] md:text-[64px] m-0 mb-5 [text-shadow:4px_4px_0_#0F3A52]">{title}</h1>
          <p className="rise d3 m-0 mb-7 text-[18px] md:text-[20px] leading-relaxed text-cream max-w-[540px]">{blurb}</p>
          <div className="rise d3"><PeekButtons delay={1.4}>
            <BookButton placement={placement} variant="orange" />
            <CallButton placement={placement} />
          </PeekButtons></div>
          <p className="rise d3 m-0 mt-6 font-bold text-cream flex items-center gap-2"><Stars /> {site.google.rating.toFixed(1)} on Google · {site.google.reviewCount} reviews</p>
        </div>
        <div className="flex flex-col pb-8 md:pb-10 lg:pb-14">
          <div className="relative h-[350px] md:h-[470px]">
            <div className="absolute inset-x-0 bottom-0 h-[260px] md:h-[380px] rounded-[28px] border-3 border-navy bg-cyan overflow-hidden">
              {video ? (
                <video src="/media/van-arrives.mp4" poster="/media/van-arrives-poster.webp" autoPlay muted loop playsInline preload="metadata" aria-label="The Here Kitty van pulling up" className="block w-full h-full object-cover" />
              ) : null}
            </div>
            <Peek delay={0.6} once className="left-6 md:left-10 bottom-[259px] md:bottom-[379px] w-[150px] h-[84px] md:w-[210px] md:h-[118px]" label="Here Kitty cat peeking over the video" />
          </div>
          
        </div>
      </div>
    </section>
  );
}

/* ---------- navy trust strip ---------- */
export function Strip({ items }: { items: string[] }) {
  return (
    <section className="bg-navy text-cream">
      <div className="wrap py-4 flex flex-wrap gap-x-8 gap-y-2 justify-between font-bold text-[14px] md:text-[15px]">
        {items.map((i) => <span key={i}>{i}</span>)}
      </div>
    </section>
  );
}

/* ---------- packages ---------- */
const shadows = ["shadow-[6px_6px_0_#5AC8D7]", "shadow-[6px_6px_0_#FFA726]", "shadow-[6px_6px_0_#E758B4]"];
export function PackageCard({ p, i, peek }: { p: Pkg; i: number; peek?: boolean }) {
  const dark = p.slug === "mani-pedi";
  return (
    <div className={`relative card p-6 md:p-7 ${shadows[i % 3]} ${dark ? "bg-navy text-cream overflow-hidden" : ""}`}>
      {p.popular && <span className="absolute -top-3 right-5 chip bg-orange text-[12px] py-1">Most booked</span>}
      <p className={`m-0 mb-1 font-display font-bold uppercase tracking-[0.12em] text-[11px] ${dark ? "text-orange" : "text-pink-dark"}`}>{p.coat}</p>
      <h3 className={`disp text-[21px] md:text-[23px] m-0 mb-3 ${dark ? "text-cream" : ""}`}>{p.name}</h3>
      <ul className={`m-0 mb-4 p-0 list-none text-[15px] leading-relaxed ${dark ? "text-cyan-soft" : "text-ink-soft"}`}>
        {p.includes.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className={dark ? "text-orange" : "text-cyan-dark"}>✓</span>{x}</li>)}
      </ul>
      <p className={`m-0 font-display font-bold text-[34px] ${dark ? "text-cream" : "text-navy"}`}>${p.price}{p.about && <span className="font-sans font-normal text-[14px] text-ink-soft ml-2">· {p.about}</span>}</p>
      {peek && <Peek delay={1.4} className="right-3 bottom-0 w-[110px] h-[62px]" label="Here Kitty cat peeking up from the card" />}
    </div>
  );
}
export function Packages({ title, blurb, limit, placement }: { title: React.ReactNode; blurb?: string; limit?: number; placement: string }) {
  const list = limit ? packages.slice(0, limit) : packages;
  return (
    <section id="packages" className="relative wrap py-16 md:py-24">
      <Peek side delay={2.6} className="right-[-6px] top-[220px] w-[150px] h-[84px] hidden md:block" label="Here Kitty cat peeking in from the side" />
      <Kick>Packages</Kick>
      <h2 className="disp text-[34px] md:text-[46px] m-0 mb-3">{title}</h2>
      {blurb && <p className="m-0 mb-9 text-[18px] max-w-[640px] leading-relaxed">{blurb}</p>}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-3">
        {list.map((p, i) => <PackageCard key={p.slug} p={p} i={i} peek={p.slug === "mani-pedi"} />)}
      </div>
      <p className="m-0 mt-7 text-[14px] text-ink-soft">Kitty must be in a carrier when the van arrives. If a groom can&rsquo;t be completed, a $50 travel fee applies. Prices match our online booking exactly.</p>
      <div className="mt-7 flex flex-wrap gap-3"><BookButton placement={placement} />{limit && <Link href="/services/" className="btn btn-cream">All packages &amp; policies</Link>}</div>
    </section>
  );
}

/* ---------- steps on a cyan band with a peek over the top ---------- */
export function Steps({ title, blurb, steps, flush }: { title: React.ReactNode; blurb?: string; steps: { n: string; t: string; d: string }[]; flush?: boolean }) {
  return (
    <section className={`relative bg-cyan band py-16 md:py-20 ${flush ? "border-t-0" : "mt-16 md:mt-24"}`}>
      <Peek delay={0.2} className="left-1/2 -ml-[95px] top-[-104px] w-[190px] h-[106px]" label="Here Kitty cat peeking over the band" />
      <div className="wrap">
        <h2 className="disp text-[34px] md:text-[46px] m-0 mb-3 text-center">{title}</h2>
        {blurb && <p className="m-0 mx-auto mb-9 max-w-[620px] text-center text-[17px] leading-relaxed">{blurb}</p>}
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s) => (
            <div key={s.n} className="card bg-cream p-7">
              <p className="m-0 mb-2 font-display font-bold text-[44px] leading-none text-pink">{s.n}</p>
              <h3 className="disp text-[22px] m-0 mb-2">{s.t}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-ink-soft">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- reviews (real Google quotes only) ---------- */
export function Reviews({ title, limit = 3 }: { title: React.ReactNode; limit?: number }) {
  return (
    <section className="wrap py-16 md:py-24">
      <Kick>Google reviews · {site.google.rating.toFixed(1)} ★</Kick>
      <h2 className="disp text-[34px] md:text-[46px] m-0 mb-8">{title}</h2>
      <div className="grid md:grid-cols-3 gap-6 pt-14">
        {reviews.slice(0, limit).map((r, i) => (
          <figure key={r.name} className="card p-6 m-0 flex flex-col gap-3 relative">
            {i === 0 && <Peek once delay={0.3} className="right-5 bottom-full w-[120px] h-[68px] md:hidden" label="Here Kitty cat peeking over a review" />}
            {i === 1 && <Peek once delay={0.3} className="right-5 bottom-full w-[120px] h-[68px] hidden md:block" label="Here Kitty cat peeking over a review" />}
            <Stars />
            <blockquote className="m-0 text-[16px] leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
            <figcaption className="font-bold text-[14px] mt-auto">{r.name} · Google{r.when && <span className="font-normal text-ink-soft"> · {r.when}</span>}</figcaption>
          </figure>
        ))}
      </div>
      <a href={site.google.url} className="inline-block mt-6 font-bold text-navy underline-offset-4 hover:text-pink-dark">Read all {site.google.reviewCount} reviews on Google →</a>
    </section>
  );
}

/* ---------- policies ---------- */
export function Policies({ compact }: { compact?: boolean }) {
  const list = compact ? policies.slice(0, 3) : policies;
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {list.map((p, i) => (
        <div key={p.t} className="card bg-cream p-5 relative overflow-hidden">
          {i === list.length - 1 && <Peek dur={8} delay={1.7} className="right-3 bottom-0 w-[90px] h-[50px]" label="Here Kitty cat peeking out of a policy card" />}
          <h3 className="disp text-[18px] m-0 mb-1">{p.t}</h3>
          <p className="m-0 text-[15px] leading-relaxed text-ink-soft">{p.d}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- FAQ ---------- */
export function FAQ({ items, title = "Quick questions" }: { items: { q: string; a: string }[]; title?: React.ReactNode }) {
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) };
  return (
    <section className="relative wrap py-14 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Peek dur={8} delay={2} className="right-10 md:right-[14%] bottom-0 w-[130px] h-[72px]" label="Here Kitty cat peeking over the line" />
      <h2 className="disp text-[34px] md:text-[40px] m-0 mb-6">{title}</h2>
      <div className="flex flex-col gap-3 max-w-[820px]">
        {items.map((i) => (
          <details key={i.q} className="card bg-cream px-5 py-4 group">
            <summary className="font-bold cursor-pointer list-none flex justify-between gap-4 items-center">{i.q}<span aria-hidden="true" className="text-pink-dark text-[22px] group-open:rotate-45 transition-transform">+</span></summary>
            <p className="m-0 mt-3 text-[15px] leading-relaxed text-ink-soft">{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------- gallery of real grooms ---------- */
export function Gallery({ title = <>Cats we&rsquo;ve made fluffy.</>, blurb = "Real cats, real grooms — every one done one-on-one in the van or at our sister salon. No stock photos here.", limit }: { title?: React.ReactNode; blurb?: string; limit?: number }) {
  const list = limit ? gallery.slice(0, limit) : gallery;
  return (
    <section className="relative wrap py-16 md:py-24">
      <Peek side delay={2.2} className="right-[-6px] top-[120px] w-[150px] h-[84px] hidden lg:block" label="Here Kitty cat peeking in from the side" />
      <Kick>Our work</Kick>
      <h2 className="disp text-[34px] md:text-[46px] m-0 mb-3">{title}</h2>
      {blurb && <p className="m-0 mb-9 max-w-[640px] text-[18px] leading-relaxed">{blurb}</p>}
      <div className="columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
        {list.map((g, i) => (
          <div key={g.name} className="mb-4 break-inside-avoid overflow-hidden rounded-[20px] border-3 border-navy shadow-[5px_5px_0_#5AC8D7]">
            <Img name={g.name} alt={g.alt} sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw" priority={i < 2} className="block w-full h-auto" />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- orange band CTA ---------- */
export function CTA({ title, blurb, placement }: { title: React.ReactNode; blurb: string; placement: string }) {
  return (
    <section className="relative bg-orange band py-14 md:py-20 overflow-hidden">
      <div className="wrap flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div><h2 className="disp text-[32px] md:text-[42px] m-0 mb-2">{title}</h2><p className="m-0 text-[17px] max-w-[560px]">{blurb}</p></div>
        <div className="shrink-0"><PeekButtons delay={0.8} dur={9}><BookButton placement={placement} /><CallButton placement={placement} /></PeekButtons></div>
      </div>
    </section>
  );
}
