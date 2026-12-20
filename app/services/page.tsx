import type { Metadata } from "next";
import Peek from "@/components/Peek";
import { Packages, Policies, CTA, Kick } from "@/components/sections";
import CatEstimator from "@/components/CatEstimator";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Cat Grooming Packages & Prices", description: `Flat-rate mobile cat grooming packages in Kansas City: haircuts, baths, brush-outs and nail trims, $50–$250. Prices match our online booking. ${site.name} comes to you.`, alternates: { canonical: "/services/" } };

export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden bg-pink-deep pt-14 md:pt-20 pb-6"><Peek once delay={0.4} className="right-6 md:right-[12%] bottom-0 w-[140px] h-[78px]" label="Here Kitty cat peeking up from the header" /><div className="wrap"><Kick light>Packages &amp; prices</Kick><h1 className="disp text-cream text-[40px] md:text-[56px] m-0 [text-shadow:4px_4px_0_#0F3A52]">Seven packages. One van. No surprises.</h1></div></section>
      <section className="wrap pt-14 md:pt-20 pb-6">
        <Kick>Price my cat&rsquo;s groom</Kick>
        <h2 className="disp text-[32px] md:text-[44px] m-0 mb-3">What will it cost?</h2>
        <p className="m-0 mb-9 max-w-[620px] text-[18px] leading-relaxed">Pick what your cat needs and its coat length — you&rsquo;ll see the exact flat price from our booking page. No hourly surprises.</p>
        <CatEstimator placement="services_estimator" />
      </section>
      <Packages placement="services_packages" title="Every package, every price." blurb="Prefer the full menu? Here&rsquo;s every package and price, exactly as they appear on our booking page. Haircuts come as a lion cut or a teddy bear cut; Amy will recommend one for your cat's coat." />
      <section className="wrap pb-16 md:pb-24">
        <h2 className="disp text-[30px] md:text-[38px] m-0 mb-5">Policies, in plain words</h2>
        <Policies />
      </section>
      <CTA title="Book your cat's package." blurb="Pick a day online; we text the arrival window. Questions first? Call and ask for Amy." placement="services_final" />
    </>
  );
}
