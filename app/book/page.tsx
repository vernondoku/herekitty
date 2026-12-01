import type { Metadata } from "next";
import { site } from "@/data/site";
export const metadata: Metadata = { title: "Book", robots: { index: false, follow: false } };
/** Static redirect to the MoeGo storefront, so /book/ works as a short link on cards and social. */
export default function Book() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${site.booking}`} />
      <section className="wrap py-20 text-center"><p className="text-[18px]">Taking you to online booking… <a href={site.booking} className="font-bold text-pink-dark underline underline-offset-2">Tap here if it doesn&rsquo;t open.</a></p></section>
    </>
  );
}
