import type { Metadata } from "next";
import Link from "next/link";
import landmarkPhotos from "@/data/landmark-photos.json";
import images from "@/data/images.json";
import { cities } from "@/data/site";

export const metadata: Metadata = { title: "Photo credits", description: "Credits and licenses for the landmark photographs on Here Kitty's service-area pages.", alternates: { canonical: "/photo-credits/" }, robots: { index: false, follow: true } };
type LP = { slug: string | null; landmark: string; file: string; approved?: boolean; creator?: string | null; license?: string | null; licenseUrl?: string | null; source?: string | null };

export default function Page() {
  const used = (landmarkPhotos as LP[]).filter((x) => x.approved && x.file in images);
  return (
    <section className="wrap pt-12 md:pt-16 pb-16 max-w-[820px]">
      <p className="kick m-0">Credits</p>
      <h1 className="disp text-[32px] md:text-[40px] m-0">Landmark photo credits</h1>
      <p className="mt-3 text-[16px] leading-relaxed">The landmark photos on our <Link href="/service-area/" className="font-bold text-pink-dark underline underline-offset-2">service-area pages</Link> were taken by the photographers below and are used under the licenses noted; each was resized and converted to WebP. Photos of cats, the van and our team are our own.</p>
      <ul className="m-0 p-0 list-none grid gap-3 mt-6 text-[15px]">
        {used.map((x) => { const city = cities.find((c) => c.slug === x.slug); return (
          <li key={x.file} className="card bg-cream p-4">
            <strong className="text-navy">{x.landmark}</strong> — <Link href={`/service-area/${x.slug}/`} className="text-pink-dark underline underline-offset-2">{city ? `${city.name}, ${city.state}` : x.slug}</Link>
            <div className="text-ink-soft mt-1">
              {x.creator ? <>Photo by {x.creator}. </> : null}
              {x.license ? (x.licenseUrl ? <><a href={x.licenseUrl} target="_blank" rel="noopener" className="underline">{x.license}</a>. </> : <>{x.license}. </>) : null}
              {x.source ? <a href={x.source} target="_blank" rel="noopener nofollow" className="underline">Source</a> : null}
            </div>
          </li>
        ); })}
      </ul>
    </section>
  );
}
