/**
 * Here Kitty Mobile Grooming — single source of truth for the site.
 * Prices and package names are copied from the Here Kitty MoeGo storefront (booking.moego.pet/ol/HereKittyMobileGrooming).
 * Policies are the owner-confirmed PRR mobile policies that apply to cats. Do not invent numbers.
 * Items marked TODO are placeholders Vern/Amy still need to confirm.
 */

export const site = {
  name: "Here Kitty",
  legalName: "HereKitty LLC",
  fullName: "Here Kitty Mobile Cat Grooming",
  url: "https://herekittygrooming.com",
  tagline: "Cat grooming in your driveway.",
  description:
    "Cat-only mobile grooming across the Kansas City metro. The van is the salon: Amy parks at your home and grooms your cat one-on-one. Flat-rate packages, online booking.",
  // TODO(Vern): confirm which number is Here Kitty's. The old site showed three different ones.
  phone: "(816) 606-4951",
  phoneHref: "tel:+18166064951",
  email: "heykittykc@gmail.com", // TODO(Vern): confirm this inbox is live
  booking: "https://booking.moego.pet/ol/HereKittyMobileGrooming/landing",
  google: { rating: 5.0, reviewCount: 24, url: "https://share.google/UTOLs7JPMqYGKQRgG" },
  hours: "Sunday–Wednesday, 9:00 AM–5:30 PM",
  hoursSchema: ["Su-We 09:00-17:30"],
  social: {
    // TODO(Vern): real profile URLs — the old site linked to bare facebook.com / instagram.com
  } as Record<string, string>,
  parent: { name: "Pet Rinse Repeat", url: "https://petrinserepeat.com", salonUrl: "https://petrinserepeat.com/salon-grooming/" },
  groomer: "Amy Ramatowski",
};

export const nav = [
  { href: "/services/", label: "Packages" },
  { href: "/how-it-works/", label: "How it works" },
  { href: "/service-area/", label: "Service area" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
];

export type Pkg = { slug: string; name: string; price: number; coat: string; includes: string[]; about?: string; popular?: boolean };

/** Verbatim package names and prices from the Here Kitty MoeGo storefront. */
export const packages: Pkg[] = [
  { slug: "teddy-bear-glow-up", name: "Cuddle Me Kitty Teddy Bear Glow Up", price: 250, coat: "Medium & long coats", about: "about 2 hrs", popular: true,
    includes: ["Teddy bear haircut", "Waterfall bubble bath", "Warm towel wrap", "Mani/pedi", "Ear cleaning"] },
  { slug: "complete-purrrr-package", name: "Soft Kitty, Happy Kitty, Sleepy Kitty Complete Purrrr Package", price: 200, coat: "Short coats", about: "about 90 min",
    includes: ["Lion haircut", "Waterfall bubble bath", "Warm towel wrap", "Mani/pedi", "Ear cleaning"] },
  { slug: "glow-up-haircut", name: "Happy Kitty Glow Up Haircut — No Bath", price: 170, coat: "Any coat", about: "about 1 hr",
    includes: ["Lion cut, teddy bear cut, or sanitary trim", "Warm towel wrap", "Gentle brush-out", "Mani/pedi", "Ear cleaning"] },
  { slug: "bath-brushout-sani", name: "Soft Kitty Bath, Brushout, Sani", price: 150, coat: "Any coat", about: "about 1 hr",
    includes: ["Waterfall bubble bath", "Blow dry", "Full brush-out", "Sanitary trim (long coats)", "Mani/pedi"] },
  { slug: "long-coat-brushout", name: "Sleepy Kitty Long Coat Brushout + Sani", price: 120, coat: "Medium & long coats",
    includes: ["Full brush-out and dematting", "Sanitary trim", "Mani/pedi", "Ear cleaning"] },
  { slug: "short-coat-brushout", name: "Sleepy Kitty Short Coat Brushout", price: 120, coat: "Short coats",
    includes: ["Full brush-out", "Sanitary shave", "Mani/pedi", "Ear cleaning"] },
  { slug: "mani-pedi", name: "Purr, Purr, Purr Mani/Pedi", price: 50, coat: "Any coat",
    includes: ["Nail trim", "Additional cat $20"] },
];

/** Owner-confirmed policies (PRR mobile policies that apply to Here Kitty). */
export const policies = [
  { t: "Carrier at the door", d: "Your cat must be in a carrier when the van arrives. It is a 20-foot walk to the van, and a loose cat in a driveway is a bad day for everyone." },
  { t: "Travel fee if we can't groom", d: "If a groom can't be completed — a cat who won't tolerate it, or no carrier — a $50 travel fee applies." },
  { t: "Arrival window", d: "You pick a day online. We text a 3-hour arrival window once the route is set, and again when we're on the way." },
  { t: "Parking", d: "We need a flat driveway or legal street parking for the van. Downtown KC is not serviced by the van because of parking restrictions." },
  { t: "Deposit", d: "A deposit is required to book and is non-refundable. It holds your spot and goes toward the groom. Card on file; cash tips welcome." },
  { t: "Cancellations", d: "Reschedule more than 24 hours ahead and your deposit carries over. Inside 24 hours, a late-cancellation fee of up to 100% of the groom may apply. Deposits are non-refundable." },
];

export type City = { slug: string; name: string; state: "MO" | "KS" };
export const cities: City[] = [
  { slug: "north-kansas-city-mo", name: "North Kansas City", state: "MO" },
  { slug: "kansas-city-mo", name: "Kansas City", state: "MO" },
  { slug: "kansas-city-ks", name: "Kansas City", state: "KS" },
  { slug: "gladstone-mo", name: "Gladstone", state: "MO" },
  { slug: "liberty-mo", name: "Liberty", state: "MO" },
  { slug: "parkville-mo", name: "Parkville", state: "MO" },
  { slug: "platte-city-mo", name: "Platte City", state: "MO" },
  { slug: "riverside-mo", name: "Riverside", state: "MO" },
  { slug: "smithville-mo", name: "Smithville", state: "MO" },
  { slug: "kearney-mo", name: "Kearney", state: "MO" },
  { slug: "independence-mo", name: "Independence", state: "MO" },
  { slug: "blue-springs-mo", name: "Blue Springs", state: "MO" },
  { slug: "lees-summit-mo", name: "Lee's Summit", state: "MO" },
  { slug: "raytown-mo", name: "Raytown", state: "MO" },
  { slug: "raymore-mo", name: "Raymore", state: "MO" },
  { slug: "grandview-mo", name: "Grandview", state: "MO" },
  { slug: "brookside-mo", name: "Brookside", state: "MO" },
  { slug: "ward-parkway-mo", name: "Ward Parkway", state: "MO" },
  { slug: "zona-rosa-mo", name: "Zona Rosa", state: "MO" },
  { slug: "overland-park-ks", name: "Overland Park", state: "KS" },
  { slug: "prairie-village-ks", name: "Prairie Village", state: "KS" },
  { slug: "leawood-ks", name: "Leawood", state: "KS" },
  { slug: "olathe-ks", name: "Olathe", state: "KS" },
  { slug: "lenexa-ks", name: "Lenexa", state: "KS" },
  { slug: "shawnee-ks", name: "Shawnee", state: "KS" },
  { slug: "merriam-ks", name: "Merriam", state: "KS" },
  { slug: "mission-ks", name: "Mission", state: "KS" },
  { slug: "fairway-ks", name: "Fairway", state: "KS" },
  { slug: "westwood-ks", name: "Westwood", state: "KS" },
  { slug: "bonner-springs-ks", name: "Bonner Springs", state: "KS" },
  { slug: "basehor-ks", name: "Basehor", state: "KS" },
  { slug: "lansing-ks", name: "Lansing", state: "KS" },
  { slug: "leavenworth-ks", name: "Leavenworth", state: "KS" },
];

/** Real public Google reviews from the Here Kitty Grooming listing (copied Nov 5, 2026). Names as shown on Google. Do not edit. */
export const reviews = [
  { name: "Alexis Murphy", when: "2 months ago", text: "Amy was amazing! Very sweet and professional kept me updated before arriving and during my cat’s grooming. Did everything I asked for and didn’t trim too much of my cat’s fur." },
  { name: "Tatum Smith", when: "5 months ago", text: "My groomer is so great and communicative every time! I have a shy kitty and I never worry about her when she’s in their care. Could not recommend enough!" },
  { name: "Jennifer Martin", when: "6 months ago", text: "Our kitties go every 6 weeks and it’s the best! Right to our driveway and back means less time and less kitty drama. My boy kitty enjoys it!" },
  { name: "Jacquelyn Kelley", when: "a month ago", text: "My cat Oliver looks like a brand new cat! Thank you!" },
];

export const faqs = [
  { q: "Where does the grooming happen?", a: "Inside the van, parked at your home. It has its own water, power, tub, and table. Nothing is set up in your house and your cat never leaves your property." },
  { q: "Do I need to be home?", a: "For the start and the end, yes. We need you to hand your cat to us and take them back when we're done, and we text your arrival window so you're not waiting around. Once your cat is in the van you're welcome to step out; we'll text when we're wrapping up." },
  { q: "Does my cat need vaccinations?", a: "We ask that your cat be current on rabies, as required in Missouri and Kansas. That includes indoor-only cats. Nothing to bring; just have the date handy if we ask. If your cat has never been vaccinated or is overdue, call us first. We can usually still help, but we'd rather know ahead of time." },
  { q: "How often should my cat be groomed?", a: "Most long-haired cats do well every 4–6 weeks; short coats every 6–8. Amy will suggest a schedule after the first visit based on your cat's coat." },
  { q: "My cat hates being handled. Can you still groom them?", a: "Often, yes — a quiet van with one calm person is a very different experience from a shop. Not every cat tolerates every service, so Amy will tell you honestly what's possible. If a groom can't be completed, a $50 travel fee applies instead of the package price." },
  { q: "Do you groom dogs too?", a: "Not in the Here Kitty van. Dogs are groomed by Pet Rinse Repeat, our sister service, in their own vans and salon." },
  { q: "Can I bring my cat to a salon instead?", a: "Yes. The Pet Rinse Repeat salon in North Kansas City also grooms cats, with its own menu and prices." },
  { q: "How do I pay?", a: "Card on file through online booking. A non-refundable deposit is required to hold the spot; the balance is charged after the groom. Cash tips are welcome." },
  { q: "Do I need a deposit, and is it refundable?", a: "Yes, and no. A deposit is required to book every appointment and is non-refundable. It holds your spot and is applied to the cost of the groom. Reschedule more than 24 hours ahead and it carries over." },
];
