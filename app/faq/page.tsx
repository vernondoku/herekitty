import type { Metadata } from "next";
import Peek from "@/components/Peek";
import { FAQ, CTA, Kick } from "@/components/sections";
import { faqs } from "@/data/site";

export const metadata: Metadata = { title: "FAQ — Mobile Cat Grooming", description: "Answers about Here Kitty mobile cat grooming in Kansas City: where the grooming happens, carriers, nervous cats, how often, and how to pay.", alternates: { canonical: "/faq/" } };

export default function Page() {
  return (
    <>
      <section className="relative overflow-hidden bg-pink-deep pt-14 md:pt-20 pb-6"><Peek once delay={0.4} className="right-6 md:right-[12%] bottom-0 w-[140px] h-[78px]" label="Here Kitty cat peeking up from the header" /><div className="wrap"><Kick light>FAQ</Kick><h1 className="disp text-cream text-[40px] md:text-[56px] m-0 [text-shadow:4px_4px_0_#0F3A52]">Questions cat people ask.</h1></div></section>
      <FAQ title="" items={faqs.filter((f) => !f.a.startsWith("TODO"))} />
      <CTA title="Still wondering?" blurb="Call and ask for Amy, or just book — she'll go over everything before the first visit." placement="faq_final" />
    </>
  );
}
