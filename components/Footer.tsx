import Link from "next/link";
import { nav, site } from "@/data/site";
import BookButton from "./BookButton";
import Peek from "./Peek";

export default function Footer() {
  return (
    <footer className="relative bg-navy text-cream border-t-4 border-navy overflow-hidden">
      <Peek kind="logo" once delay={0.3} className="right-4 md:right-16 bottom-0 w-[200px] h-[120px] md:w-[300px] md:h-[175px]" label="Here Kitty logo peeking from the footer" />
      <div className="wrap pt-16 pb-36 md:py-20 relative">
        <h2 className="disp text-cream text-[40px] md:text-[54px] m-0 mb-3">Here, kitty kitty.</h2>
        <p className="m-0 mb-6 text-[17px] max-w-[560px] leading-relaxed text-cyan-soft">Book online and we&rsquo;ll text your arrival window. A non-refundable deposit is required to hold your spot; it goes toward the groom.</p>
        <BookButton placement="footer" variant="navy" />
        <div className="grid sm:grid-cols-3 gap-8 mt-14 text-[14px] text-cyan-soft">
          <div>
            <p className="m-0 font-bold text-cream">{site.fullName}</p>
            <p className="m-0">{site.legalName} · Kansas City metro</p>
            <p className="m-0">{site.hours}</p>
          </div>
          <div className="flex flex-col gap-1">
            {nav.map((n) => <Link key={n.href} href={n.href} className="text-cream no-underline hover:text-orange">{n.label}</Link>)}
            <Link href="/privacy/" className="text-cream no-underline hover:text-orange">Privacy</Link>
            <Link href="/photo-credits/" className="text-cream no-underline hover:text-orange">Photo credits</Link>
          </div>
          <div className="flex flex-col gap-1">
            <a href={site.phoneHref} className="text-cream no-underline hover:text-orange">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="text-cream no-underline hover:text-orange">{site.email}</a>
            {site.social.facebook && <a href={site.social.facebook} target="_blank" rel="noopener" className="text-cream no-underline hover:text-orange">Facebook</a>}
            <a href={site.google.url} className="text-cream no-underline hover:text-orange">{site.google.rating.toFixed(1)} ★ on Google · {site.google.reviewCount} reviews</a>
            <p className="m-0 mt-2">Dogs? See <a href={site.parent.url} className="text-orange underline underline-offset-2">{site.parent.name}</a>, our sister service.</p>
          </div>
        </div>
        <p className="m-0 mt-10 text-[12px] text-cyan-soft/70 md:pr-[340px]">© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
