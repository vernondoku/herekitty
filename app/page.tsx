import type { Metadata } from "next";
import Link from "next/link";
import { Hero, Strip, Packages, Steps, Reviews, FAQ, CTA, Kick, Gallery } from "@/components/sections";
import CatEstimator from "@/components/CatEstimator";
import Img from "@/components/Img";
import Peek from "@/components/Peek";
import { site, cities, faqs } from "@/data/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const chips = cities.slice(0, 8);
  return (
    <>
      <Hero kick="100% mobile · we come to you" placement="home_hero"
        title={<>Cat grooming<br />in your driveway.</>}
        blurb="There's no shop to drive to. The Here Kitty van is the salon: it parks at your home, Amy grooms your cat inside it one-on-one, and you're 20 feet away the whole time." />
      <Strip items={["The van is the salon — no shop, no drop-off", "Cats only — never a dog in the van", "We park in your driveway", "Kansas City metro, both sides of the state line"]} />
      <section className="relative wrap py-16 md:py-24">
        <Peek side delay={2.4} className="right-[-6px] top-[120px] w-[150px] h-[84px] hidden lg:block" label="Here Kitty cat peeking in from the side" />
        <Kick>Pick the purr</Kick>
        <h2 className="disp text-[34px] md:text-[46px] m-0 mb-3">What will your cat&rsquo;s groom cost?</h2>
        <p className="m-0 mb-9 max-w-[620px] text-[18px] leading-relaxed">Flat prices, no hourly surprises. Pick what your cat needs and see the exact price &mdash; every package includes a mani/pedi and ear cleaning.</p>
        <CatEstimator placement="home_estimator" />
        <div className="mt-7"><Link href="/services/" className="btn btn-cream">See all 7 packages &amp; policies</Link></div>
      </section>
      <Steps title="Three steps, zero car rides." blurb="Your cat never leaves home. The van carries its own water, power, tub and table, so nothing is set up in your house." steps={[
        { n: "1", t: "Book online", d: "Pick a package and a day. We text you a 3-hour arrival window once Amy's route is set." },
        { n: "2", t: "The van pulls up", d: "Have kitty in a carrier at the door. It's a 20-foot walk to the van, and your cat never sees another animal." },
        { n: "3", t: "Fluffy and home", d: "One cat, one groomer, start to finish. Card on file, cash tips welcome." },
      ]} />
      <section className="wrap pt-24 pb-16 md:pt-28 md:pb-24 grid lg:grid-cols-2 gap-10 items-center">
        <div className="relative pt-10">
          <Peek once delay={0.5} className="right-8 top-[-44px] w-[150px] h-[84px] z-0" label="Here Kitty cat peeking from behind the photo" />
          <Img name="cat-persian-salon" alt="A black-and-white Persian cat lying calmly on a grooming table" className="w-full h-[420px] md:h-[520px] object-cover object-[center_40%] rounded-[28px] border-3 border-navy shadow-[8px_8px_0_#5AC8D7]" sizes="(min-width:1024px) 50vw, 100vw" />
        </div>
        <div>
          <Kick>Why a van beats a shop for cats</Kick>
          <h2 className="disp text-[34px] md:text-[44px] m-0 mb-4">Cats don&rsquo;t do waiting rooms.</h2>
          <p className="m-0 mb-4 text-[17px] leading-relaxed">A grooming shop means a car ride, a lobby, barking, and strangers. Most cats arrive stressed before the groom even starts. In the van it&rsquo;s quiet, it smells like nothing, and the only other heartbeat is Amy&rsquo;s.</p>
          <p className="m-0 mb-6 text-[17px] leading-relaxed">Amy grooms cats all day, in the van and at our sister salon. Cats that &ldquo;can&rsquo;t be groomed&rdquo; often can — she&rsquo;ll tell you honestly what&rsquo;s possible for yours.</p>
          <Link href="/about/" className="btn btn-cream">Meet Amy</Link>
        </div>
      </section>
      <Gallery />
      <Reviews title="What the cat parents say." />
      <section className="relative bg-cyan band py-14 md:py-20">
        <Peek dur={10} delay={0.8} className="left-8 md:left-[18%] top-[-104px] w-[150px] h-[84px] rotate-180 hidden md:block" label="Here Kitty cat hanging upside down from the band" />
        <div className="wrap grid lg:grid-cols-2 gap-10">
          <div>
            <h2 className="disp text-[32px] md:text-[40px] m-0 mb-3">Where the van goes</h2>
            <p className="m-0 mb-5 text-[17px] leading-relaxed">Kansas City metro, Missouri and Kansas sides — the same 33 cities as our sister service. Downtown KC is salon-only because of parking.</p>
            <div className="flex flex-wrap gap-2">{chips.map((c) => <Link key={c.slug} href={`/service-area/${c.slug}/`} className="chip no-underline hover:bg-orange">{c.name}</Link>)}<Link href="/service-area/" className="chip bg-orange no-underline">+ {cities.length - chips.length} more</Link></div>
          </div>
          <div>
            <h2 className="disp text-[32px] md:text-[40px] m-0 mb-3">Good to know</h2>
            <ul className="m-0 p-0 list-none flex flex-col gap-2 text-[16px]">
              {["Kitty in a carrier when we arrive", "$50 travel fee if a groom can't be completed", "3-hour arrival window, texted the morning of", "Flat driveway or street parking for the van"].map((x) => <li key={x} className="flex gap-2.5 font-semibold text-navy"><span aria-hidden="true" className="text-pink-dark underline underline-offset-2">✓</span>{x}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <FAQ items={faqs.filter((f) => !f.a.startsWith("TODO")).slice(0, 4)} />
      <CTA title="Ready when your cat is." blurb={`Book online in two minutes, or call ${site.phone}. A non-refundable deposit is required to hold your spot; it goes toward the groom.`} placement="home_final" />
    </>
  );
}
