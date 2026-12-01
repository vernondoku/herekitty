import type { Metadata } from "next";
import Link from "next/link";
import { CTA, Kick } from "@/components/sections";
import Peek from "@/components/Peek";
import { cities, site } from "@/data/site";

export const metadata: Metadata = { title: "Service Area — Kansas City Metro", description: "Here Kitty mobile cat grooming serves 33 cities across the Kansas City metro on both sides of the state line. See if your city is on the route.", alternates: { canonical: "/service-area/" } };

export default function Page() {
  const mo = cities.filter((c) => c.state === "MO"); const ks = cities.filter((c) => c.state === "KS");
  return (
    <>
      <section className="relative bg-orange pt-14 md:pt-20 pb-10 border-b-4 border-navy overflow-hidden">
        <Peek side delay={1} className="right-[-6px] top-10 w-[150px] h-[84px] hidden md:block" />
        <div className="wrap"><Kick>Service area</Kick><h1 className="disp text-[40px] md:text-[56px] m-0">Where the van goes.</h1><p className="m-0 mt-4 text-[18px] max-w-[640px] leading-relaxed">{cities.length} cities across the Kansas City metro, Missouri and Kansas. Not on the list? Book anyway — the booking page checks your address and tells you right away.</p></div>
      </section>
      <section className="relative wrap py-14 md:py-20 pb-24 grid md:grid-cols-2 gap-10 overflow-hidden">
        <Peek dur={9} delay={1.5} className="left-1/2 -ml-[70px] bottom-0 w-[140px] h-[78px]" label="Here Kitty cat peeking up between the states" />
        {[["Missouri", mo], ["Kansas", ks]].map(([label, list]) => (
          <div key={label as string}>
            <h2 className="disp text-[28px] m-0 mb-4">{label as string}</h2>
            <div className="flex flex-wrap gap-2">{(list as typeof cities).map((c) => <Link key={c.slug} href={`/service-area/${c.slug}/`} className="chip no-underline hover:bg-orange">{c.name}</Link>)}</div>
          </div>
        ))}
      </section>
      <section className="wrap pt-4 pb-14 md:pb-20"><div className="card bg-cream p-6 md:p-8 max-w-[820px]"><h2 className="disp text-[24px] m-0 mb-2">Downtown Kansas City</h2><p className="m-0 text-[16px] leading-relaxed">The van can&rsquo;t park downtown, so downtown clients are welcome at our sister salon, <a href={site.parent.salonUrl} className="font-bold text-pink-dark underline underline-offset-2">Pet Rinse Repeat in North Kansas City</a>, which also grooms cats.</p></div></section>
      <CTA title="On the route? Book it." blurb="Pick your package and a day; the booking page confirms your address is in the service area." placement="area_final" />
    </>
  );
}
