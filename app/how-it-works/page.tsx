import type { Metadata } from "next";
import Peek from "@/components/Peek";
import { Steps, Policies, CTA, Kick, FAQ } from "@/components/sections";
import { faqs } from "@/data/site";

export const metadata: Metadata = { title: "How Mobile Cat Grooming Works", description: "What happens when the Here Kitty van comes to your home: booking, the arrival window, the carrier rule, and what's inside the van.", alternates: { canonical: "/how-it-works/" } };

export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden bg-cyan pt-14 md:pt-20 pb-6 border-b-4 border-navy"><Peek once delay={0.4} className="right-6 md:right-[12%] bottom-0 w-[140px] h-[78px]" label="Here Kitty cat peeking up from the header" /><div className="wrap"><Kick>How it works</Kick><h1 className="disp text-[40px] md:text-[56px] m-0">The salon parks outside.</h1><p className="m-0 mt-4 text-[18px] max-w-[640px] leading-relaxed">The Here Kitty van is a complete grooming salon on wheels: its own water tank, power, tub, dryer and table. Nothing comes into your house and your cat never leaves your property.</p></div></section>
      <Steps title="Booking to fluffy, in three steps." steps={[
        { n: "1", t: "Book online", d: "Choose a package and a day. New clients add a card and a deposit that goes toward the groom. You'll get a text confirming the request." },
        { n: "2", t: "We text your window", d: "Once Amy's route for that day is set, you get a 3-hour arrival window, then another text when she's on the way." },
        { n: "3", t: "The van pulls up", d: "Kitty is in a carrier at the door. Amy carries the carrier to the van, grooms one-on-one, and brings your cat back to you. Typical visit: 1–2 hours depending on package." },
      ]} />
      <section className="wrap py-16 md:py-24"><h2 className="disp text-[30px] md:text-[38px] m-0 mb-5">The rules we ask you to know</h2><Policies /></section>
      <FAQ items={faqs.filter((f) => !f.a.startsWith("TODO"))} />
      <CTA title="See a day that works?" blurb="Real availability is on the booking page. Most new clients book 1–3 weeks out depending on area." placement="how_final" />
    </>
  );
}
