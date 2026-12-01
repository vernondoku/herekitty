import type { Metadata } from "next";
import Peek from "@/components/Peek";
import { Packages, Policies, CTA, Kick } from "@/components/sections";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Cat Grooming Packages & Prices", description: `Flat-rate mobile cat grooming packages in Kansas City: haircuts, baths, brush-outs and nail trims, $50–$250. Prices match our online booking. ${site.name} comes to you.`, alternates: { canonical: "/services/" } };

export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden bg-pink-deep pt-14 md:pt-20 pb-6"><Peek once delay={0.4} className="right-6 md:right-[12%] bottom-0 w-[140px] h-[78px]" label="Here Kitty cat peeking up from the header" /><div className="wrap"><Kick light>Packages &amp; prices</Kick><h1 className="disp text-cream text-[40px] md:text-[56px] m-0 [text-shadow:4px_4px_0_#0F3A52]">Seven packages. One van. No surprises.</h1></div></section>
      <Packages placement="services_packages" title="Every package, every price." blurb="These are the exact names and prices on our booking page. Haircuts come as a lion cut or a teddy bear cut; Amy will recommend one for your cat's coat." />
      <section className="wrap pb-16 md:pb-24">
        <h2 className="disp text-[30px] md:text-[38px] m-0 mb-5">Policies, in plain words</h2>
        <Policies />
      </section>
      <CTA title="Book your cat's package." blurb="Pick a day online; we text the arrival window. Questions first? Call and ask for Amy." placement="services_final" />
    </>
  );
}
