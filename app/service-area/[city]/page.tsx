import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Img from "@/components/Img";
import BookButton from "@/components/BookButton";
import CallButton from "@/components/CallButton";
import Peek from "@/components/Peek";
import { Kick, Stars, PackageCard, Reviews, FAQ, CTA, Policies, PeekButtons } from "@/components/sections";
import { cities, site, packages, faqs } from "@/data/site";
import cityContent from "@/data/cities-content.json";
import landmarkPhotos from "@/data/landmark-photos.json";
import images from "@/data/images.json";

export function generateStaticParams() { return cities.map((c) => ({ city: c.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params; const c = cities.find((x) => x.slug === city);
  if (!c) return {};
  return {
    title: `Mobile Cat Grooming in ${c.name}, ${c.state}`,
    description: `Here Kitty brings cat-only mobile grooming to your driveway in ${c.name}, ${c.state}. Flat-rate packages, one cat at a time, no car ride. Book online.`,
    alternates: { canonical: `/service-area/${c.slug}/` },
  };
}

type LP = { slug: string | null; landmark: string; file: string; alt: string; approved?: boolean; pos?: string; creator?: string | null; license?: string | null };
type Mark = string | { name: string; note?: string };
type ImgName = keyof typeof images;

export default async function Page({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params; const c = cities.find((x) => x.slug === city);
  if (!c) notFound();
  const where = `${c.name}, ${c.state}`;
  const lp = (landmarkPhotos as LP[]).find((x) => x.slug === c.slug && x.approved && x.file in images);
  const local = (cityContent as { slug: string; neighborhoods: string[]; landmarks: Mark[]; localNote?: string | null }[]).find((x) => x.slug === c.slug);
  const hoods = local?.neighborhoods ?? [];
  const marks = (local?.landmarks ?? []).map((m) => (typeof m === "string" ? { name: m } : m));
  const others = cities.filter((x) => x.slug !== c.slug);
  const p = (s: string) => `city_${s}_${c.slug}`;
  const top3 = packages.slice(0, 3);
  const schema = {
    "@context": "https://schema.org", "@type": "Service", name: `Mobile cat grooming in ${where}`, serviceType: "Mobile cat grooming",
    provider: { "@id": `${site.url}/#business` }, areaServed: { "@type": "City", name: where }, url: `${site.url}/service-area/${c.slug}/`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {/* Landmark hero (when a licensed photo is approved) or the brand hero */}
      <section className="relative overflow-hidden bg-pink-deep text-cream border-b-4 border-navy">
        {lp && <>
          <Img name={lp.file as ImgName} priority alt={lp.alt} sizes="100vw" className={`absolute inset-0 w-full h-full object-cover ${lp.pos ?? "object-center"}`} />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/45 via-navy/45 to-navy/75" />
        </>}
        <div className="wrap relative pt-16 pb-24 md:pt-24 md:pb-32 flex flex-col items-start gap-4 max-w-[820px]">
          <p className="m-0 inline-flex items-center gap-2 font-display font-bold uppercase tracking-[0.12em] text-[12px] text-navy bg-orange border-3 border-navy rounded-full px-4 py-2">Cats only · mobile · {where}</p>
          <h1 className="disp text-cream text-[40px] md:text-[60px] m-0 [text-shadow:4px_4px_0_#0F3A52]">Cat grooming in your {c.name} driveway.</h1>
          <p className="m-0 text-[18px] md:text-[20px] leading-relaxed max-w-[600px]">The Here Kitty van parks at your home in {where} and Amy grooms your cat inside it, one-on-one. No carrier ride across town, no dogs, no lobby.</p>
          <PeekButtons delay={1.4}><BookButton placement={p("hero")} variant="orange" /><CallButton placement={p("hero")} /></PeekButtons>
          <p className="m-0 font-bold flex items-center gap-2"><Stars /> {site.google.rating.toFixed(1)} on Google · {site.google.reviewCount} reviews</p>
        </div>
        <Peek once delay={0.5} className="right-6 md:right-[10%] bottom-0 w-[150px] h-[84px]" label={`Here Kitty cat peeking up in ${c.name}`} />
        {lp?.creator && <p className="absolute left-3 bottom-2 m-0 text-[11px] text-cream/80">Photo: {lp.creator}{lp.license ? ` · ${lp.license}` : ""} · <Link href="/photo-credits/" className="underline">credits</Link></p>}
      </section>

      {/* Neighborhoods + landmarks */}
      <section className="wrap py-14 md:py-20 grid lg:grid-cols-2 gap-10">
        <div>
          <Kick>Where we go in {c.name}</Kick>
          <h2 className="disp text-[30px] md:text-[38px] m-0 mb-3">Neighborhoods on the route</h2>
          <p className="m-0 mb-4 text-[16px] leading-relaxed">Anywhere in {where} with a flat driveway or legal street parking for the van. Not sure? Book anyway — the booking page checks your address right away.</p>
          {hoods.length > 0 && <div className="flex flex-wrap gap-2">{hoods.map((h) => <span key={h} className="chip">{h}</span>)}</div>}
          {local?.localNote && <p className="m-0 mt-4 text-[15px] text-ink-soft">{local.localNote}</p>}
        </div>
        <div>
          <Kick>Around town</Kick>
          <h2 className="disp text-[30px] md:text-[38px] m-0 mb-3">{c.name} landmarks we drive past</h2>
          <ul className="m-0 p-0 list-none flex flex-col gap-2">
            {marks.map((m) => <li key={m.name} className="card bg-cream px-4 py-3"><span className="font-bold text-navy">{m.name}</span>{m.note && <span className="block text-[14px] text-ink-soft">{m.note}</span>}</li>)}
          </ul>
        </div>
      </section>

      {/* Packages */}
      <section className="relative wrap pb-14 md:pb-20">
        <Kick>Packages</Kick>
        <h2 className="disp text-[30px] md:text-[38px] m-0 mb-6">Most-booked in {c.name}</h2>
        <div className="grid md:grid-cols-3 gap-6 pt-3">{top3.map((pk, i) => <PackageCard key={pk.slug} p={pk} i={i} />)}</div>
        <div className="mt-7 flex flex-wrap gap-3"><BookButton placement={p("packages")} /><Link href="/services/" className="btn btn-cream">All seven packages</Link></div>
      </section>

      <Reviews title={<>Cat parents across KC.</>} />

      <section className="wrap pb-14 md:pb-20">
        <h2 className="disp text-[28px] md:text-[34px] m-0 mb-5">Before the van arrives in {c.name}</h2>
        <Policies compact />
      </section>

      <FAQ title={`Questions from ${c.name} cat parents`} items={[
        { q: `Do you really come to ${c.name}?`, a: `Yes. ${where} is on the Here Kitty route. The van carries its own water and power, so all we need is a place to park.` },
        ...faqs.filter((f) => !f.a.startsWith("TODO")).slice(0, 3),
      ]} />

      <CTA title={`Book your ${c.name} visit.`} blurb="Pick a package and a day; we text your 3-hour arrival window once the route is set." placement={p("final")} />

      <section className="wrap py-10 text-[14px]">
        <p className="m-0 mb-2 font-bold text-navy">Also serving</p>
        <div className="flex flex-wrap gap-x-3 gap-y-1">{others.map((o) => <Link key={o.slug} href={`/service-area/${o.slug}/`} className="text-ink-soft no-underline hover:text-pink-dark">{o.name}, {o.state}</Link>)}</div>
      </section>
    </>
  );
}
