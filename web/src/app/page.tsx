import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Instagram,
  Mail,
  MapPin,
  MoveRight,
  PhoneCall,
  Sparkles,
  Truck,
} from "lucide-react";

const featuredCollections = [
  {
    title: "Desert Bloom",
    description: "Sheer silhouettes, sun-washed tones, and artful embroidery.",
    image:
      "https://images.unsplash.com/photo-1551022377-3d2c1e4b9a2a?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Moonlight Soirée",
    description: "Velvet layers and luminous satins inspired by twilight.",
    image:
      "https://images.unsplash.com/photo-1490481934439-81a3ff826d25?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Casbah Essentials",
    description: "Elevated everyday staples with Persian tailoring.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop",
  },
];

const highlightProducts = [
  {
    name: "Saffron Muse Kaftan",
    price: "$540",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Midnight Garden Gown",
    price: "$790",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Pearl Mirage Blazer",
    price: "$420",
    image:
      "https://images.unsplash.com/photo-1529692236671-f1dcdd7cf9a1?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Fresco Silk Trouser",
    price: "$310",
    image:
      "https://images.unsplash.com/photo-1575467677545-3c2100074815?q=80&w=800&auto=format&fit=crop",
  },
];

const editorial = [
  {
    name: "Elham Rostami",
    role: "Creative Director",
    quote:
      "Our atelier blends heritage motifs with fluid modernity, crafting pieces made to be collected.",
    image:
      "https://static01.nyt.com/images/2023/04/03/multimedia/03IRAN-FASHION-01-pjkq/03IRAN-FASHION-01-pjkq-superJumbo.jpg",
  },
  {
    name: "Lina Azimi",
    role: "Textile Archivist",
    quote:
      "Every fabric is hand-selected from sustainable mills across the Mediterranean basin.",
    image:
      "https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=800&auto=format&fit=crop",
  },
];

const services = [
  {
    title: "Made-to-Measure Atelier",
    description:
      "Private fittings with our artisans for bespoke gowns and bridal couture.",
    icon: Sparkles,
  },
  {
    title: "Worldwide Priority Shipping",
    description:
      "Complimentary express delivery on signature looks in 90+ destinations.",
    icon: Truck,
  },
  {
    title: "Concierge Styling",
    description:
      "Personal stylists curate multi-look edits aligned with your calendar.",
    icon: PhoneCall,
  },
];

const lookbook = [
  {
    title: "The Marrakech Light",
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Persian Riviera",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Lunar New Dawn",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1000&auto=format&fit=crop",
  },
  {
    title: "Sandstone Evenings",
    image:
      "https://images.unsplash.com/photo-1554050857-c84a8abdb5e2?q=80&w=1000&auto=format&fit=crop",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-24 px-6 pb-24 pt-12 lg:px-12 lg:pt-16">
      <header className="flex flex-col gap-12 rounded-3xl bg-gradient-to-br from-rose-50 via-amber-50/80 to-white p-10 shadow-sm ring-1 ring-white/70 backdrop-blur lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:p-16">
        <div className="flex flex-1 flex-col gap-6">
          <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.3em] text-amber-700">
            <Sparkles className="h-4 w-4" />
            Negin Boutique
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-neutral-900 md:text-5xl lg:text-6xl">
            Persian-inspired couture for luminous modern wardrobes.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">
            Explore curated edits, limited atelier drops, and timeless pieces
            that celebrate the rhythm of Tehran nights and Mediterranean
            mornings.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#collections"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              View Collections
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="#concierge"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 px-7 py-3 text-sm font-semibold text-neutral-900 transition hover:border-neutral-900"
            >
              Concierge Styling
            </Link>
          </div>
        </div>

        <div className="relative flex flex-1 justify-center">
          <div className="absolute -left-12 top-12 h-24 w-24 rounded-full bg-amber-100/70 blur-2xl" />
          <div className="absolute -right-10 bottom-16 h-24 w-24 rounded-full bg-rose-100 blur-3xl" />
          <div className="relative overflow-hidden rounded-[36px] border border-white/70 shadow-xl">
            <Image
              src="https://cdn.shopify.com/s/files/1/0680/4150/7113/files/atelier-fashion-editorial.jpg?v=1722867990"
              alt="Editorial look"
              width={520}
              height={640}
              className="h-[420px] w-[260px] object-cover md:h-[520px] md:w-[360px]"
              priority
            />
          </div>
        </div>
      </header>

      <section
        id="collections"
        className="flex flex-col gap-12 rounded-[32px] border border-white/60 bg-white/80 p-10 shadow-sm backdrop-blur-lg"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
              Signature Collections
            </h2>
            <p className="mt-2 max-w-2xl text-neutral-600">
              Each edit is crafted in small batches, celebrating Iranian craft
              through modern silhouettes and bespoke textiles.
            </p>
          </div>
          <Link
            href="#lookbook"
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900"
          >
            Explore Lookbook
            <MoveRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredCollections.map((collection) => (
            <article
              key={collection.title}
              className="group relative overflow-hidden rounded-[28px] border border-neutral-200/70 bg-white shadow-sm transition duration-300 hover:-translate-y-1"
            >
              <div className="relative h-72">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/10" />
              </div>
              <div className="flex flex-col gap-3 px-6 pb-6 pt-5">
                <h3 className="text-xl font-semibold text-neutral-900">
                  {collection.title}
                </h3>
                <p className="text-sm text-neutral-600">
                  {collection.description}
                </p>
                <button className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 transition group-hover:gap-3">
                  View edit
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-10 rounded-[32px] border border-white/70 bg-white/90 p-10 shadow-sm backdrop-blur">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-semibold text-neutral-900 md:text-4xl">
            Spotlight Styles
          </h2>
          <p className="max-w-2xl text-neutral-600">
            Versatile essentials tailored for luminous evenings, inspired by the
            Bazaar-e Bozorg palette and Mediterranean light.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {highlightProducts.map((product) => (
            <article
              key={product.name}
              className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200/60 bg-white/80 p-4 shadow-sm transition hover:-translate-y-1 hover:border-neutral-300"
            >
              <div className="relative h-64 overflow-hidden rounded-2xl bg-neutral-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 px-1 pt-4">
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {product.name}
                  </h3>
                  <p className="text-sm text-neutral-500">Limited atelier run</p>
                </div>
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-wide text-neutral-900">
                    {product.price}
                  </span>
                  <button className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-neutral-900 transition hover:border-neutral-900">
                    Add to edit
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="concierge"
        className="grid gap-10 rounded-[32px] border border-white/70 bg-white/90 p-10 shadow-sm backdrop-blur md:grid-cols-12"
      >
        <div className="md:col-span-5">
          <h2 className="text-3xl font-semibold text-neutral-900 md:text-4xl">
            Concierge Experiences
          </h2>
          <p className="mt-4 text-neutral-600">
            Tailored atelier services ensure fittings feel personal, intimate,
            and seamlessly orchestrated across time zones.
          </p>
        </div>
        <div className="md:col-span-7 grid gap-6">
          {services.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="flex items-start gap-4 rounded-3xl border border-neutral-200/60 bg-neutral-50/80 p-6 transition hover:-translate-y-1 hover:border-neutral-300"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-900 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-neutral-900">
                  {title}
                </h3>
                <p className="text-sm text-neutral-600">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="lookbook"
        className="grid gap-10 rounded-[32px] border border-white/70 bg-white/90 p-10 shadow-sm backdrop-blur"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-neutral-900 md:text-4xl">
              Atelier Lookbook
            </h2>
            <p className="mt-2 max-w-2xl text-neutral-600">
              A visual journal capturing our capsule stories from Tehran, Dubai,
              and the Mediterranean coastlines.
            </p>
          </div>
          <Link
            href="#newsletter"
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900"
          >
            Receive launch notes
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {lookbook.map((entry) => (
            <figure
              key={entry.title}
              className="group relative overflow-hidden rounded-[28px]"
            >
              <Image
                src={entry.image}
                alt={entry.title}
                width={400}
                height={560}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5 text-sm font-medium tracking-wide text-white">
                {entry.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="grid gap-10 rounded-[32px] border border-white/70 bg-white/90 p-10 shadow-sm backdrop-blur md:grid-cols-3">
        {editorial.map((person) => (
          <article
            key={person.name}
            className="flex flex-col gap-6 rounded-[28px] border border-neutral-200/60 bg-white/80 p-6"
          >
            <div className="relative h-40 overflow-hidden rounded-2xl">
              <Image
                src={person.image}
                alt={person.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-neutral-900">
                {person.name}
              </h3>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                {person.role}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-neutral-600">
              “{person.quote}”
            </p>
          </article>
        ))}
        <div className="flex flex-col gap-6 rounded-[28px] border border-dashed border-neutral-300/80 bg-neutral-50/60 p-6">
          <h3 className="text-xl font-semibold text-neutral-900">
            Join our inner circle
          </h3>
          <p className="text-sm text-neutral-600">
            Be the first to receive atelier previews, trunk show invitations,
            and residency collaborations.
          </p>
          <form className="flex flex-col gap-3" id="newsletter">
            <label className="text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
              Email
            </label>
            <div className="flex w-full items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 focus-within:border-neutral-900">
              <Mail className="h-4 w-4 text-neutral-400" />
              <input
                type="email"
                placeholder="you@atelier.com"
                className="flex-1 border-none bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Request Access
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </section>

      <footer className="flex flex-col gap-8 rounded-[32px] border border-white/70 bg-white/90 p-10 shadow-sm backdrop-blur">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.4em] text-amber-700">
              <Sparkles className="h-4 w-4" />
              Negin Boutique
            </span>
            <p className="max-w-lg text-sm text-neutral-600">
              Atelier headquarters nestled in the heart of Tehran&apos;s
              historical district with satellite styling suites in Dubai and
              Istanbul.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" /> 48 Ferdowsi Ave, Tehran
              </span>
              <span className="inline-flex items-center gap-2">
                <PhoneCall className="h-4 w-4" /> +98 (21) 5554 1201
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <Link
              href="https://instagram.com"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 text-neutral-900 transition hover:border-neutral-900"
            >
              <Instagram className="h-5 w-5" />
            </Link>
            <Link
              href="mailto:concierge@neginboutique.com"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 text-neutral-900 transition hover:border-neutral-900"
            >
              <Mail className="h-5 w-5" />
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-2 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Negin Boutique. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#collections" className="hover:text-neutral-800">
              Collections
            </Link>
            <Link href="#concierge" className="hover:text-neutral-800">
              Concierge
            </Link>
            <Link href="#lookbook" className="hover:text-neutral-800">
              Lookbook
            </Link>
            <Link href="#newsletter" className="hover:text-neutral-800">
              Newsletter
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
