import type { Metadata } from "next";
import Peek from "@/components/Peek";
import { CTA, Kick, Reviews } from "@/components/sections";
import Img from "@/components/Img";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About Here Kitty & Amy", description: "Here Kitty is the cat-only mobile grooming service from the Pet Rinse Repeat family, run by groomer and rescue founder Amy Ramatowski in Kansas City.", alternates: { canonical: "/about/" } };

export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden bg-cyan pt-14 md:pt-20 pb-10 border-b-4 border-navy"><Peek once delay={0.4} className="right-6 md:right-[12%] bottom-0 w-[140px] h-[78px]" label="Here Kitty cat peeking up from the header" /><div className="wrap"><Kick>About</Kick><h1 className="disp text-[40px] md:text-[56px] m-0">A cat groomer with a van.</h1></div></section>
      <section className="wrap py-14 md:py-20 grid lg:grid-cols-[1fr_1.2fr] gap-10 items-start">
        <div className="relative pt-10"><Peek once delay={0.6} className="left-8 top-[-44px] w-[150px] h-[84px] z-0" label="Here Kitty cat peeking from behind the photo" /><Img name="cat-persian-salon" alt="A Persian cat resting calmly on the grooming table" className="w-full h-[420px] object-cover object-[center_40%] rounded-[28px] border-3 border-navy shadow-[8px_8px_0_#FFA726]" sizes="(min-width:1024px) 45vw, 100vw" /></div>
        <div className="text-[17px] leading-relaxed flex flex-col gap-4">
          <p className="m-0">{site.groomer} is a professional groomer and the founder of People Helping Paws, a 501(c)(3) animal rescue. She co-founded Pet Rinse Repeat in Kansas City with Vernon Doku, and Here Kitty is the part of that family built just for cats.</p>
          <p className="m-0">Cats were always booked around the dogs: squeezed into salon schedules, carried past barking kennels, groomed by whoever was free. Here Kitty flips that. One van, cats only, Amy at the table every time, parked in your driveway so the cat never has to go anywhere.</p>
          <p className="m-0">The packages are flat-rate on purpose. You pick one online and that&rsquo;s the price. If a cat decides mid-groom that today is not the day, Amy stops — a $50 travel fee instead of a fight.</p>
          <p className="m-0 font-bold text-navy">Dogs? That&rsquo;s <a href={site.parent.url} className="text-pink-dark underline underline-offset-2">Pet Rinse Repeat</a>: mobile vans and a salon in North Kansas City.</p>
        </div>
      </section>
      <Reviews title="From the Google listing." limit={3} />
      <CTA title="Meet Amy in your driveway." blurb="Book a package online and she'll text when she's on the way." placement="about_final" />
    </>
  );
}
