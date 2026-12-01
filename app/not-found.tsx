import Link from "next/link";
import Peek from "@/components/Peek";
export default function NotFound() {
  return (
    <section className="relative wrap py-24 text-center overflow-hidden">
      <h1 className="disp text-[48px] m-0 mb-3">Nothing here but a cat.</h1>
      <p className="text-[18px] m-0 mb-6">That page doesn&rsquo;t exist. The packages do.</p>
      <Link href="/" className="btn btn-pink">Back home</Link>
      <Peek once delay={0.2} className="left-1/2 -ml-[105px] bottom-0 w-[210px] h-[118px]" />
    </section>
  );
}
