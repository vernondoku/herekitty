import type { Metadata } from "next";
import { site } from "@/data/site";
export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy/" } };
export default function Page() {
  return (
    <section className="wrap py-14 md:py-20 max-w-[820px] text-[16px] leading-relaxed">
      <h1 className="disp text-[36px] m-0 mb-6">Privacy</h1>
      <p>{site.legalName} (&ldquo;Here Kitty&rdquo;) runs this website. Booking, payment and appointment details are handled by MoeGo on booking.moego.pet under MoeGo&rsquo;s own privacy policy; we see the booking details you enter there so we can groom your cat and contact you about appointments.</p>
      <p>This site itself collects only what web analytics normally collect (pages viewed, device type, how you arrived) through Google Tag Manager and Google Analytics, and we use it to understand which pages lead to bookings. We do not sell personal information.</p>
      <p>By giving us your mobile number you agree to receive appointment texts (confirmations, arrival windows, reminders). Reply STOP to any message to opt out; message and data rates may apply.</p>
      <p>Questions: <a href={`mailto:${site.email}`} className="font-bold text-pink-dark underline underline-offset-2">{site.email}</a>.</p>
    </section>
  );
}
