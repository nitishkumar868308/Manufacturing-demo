
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Factory,
  Settings2,
  ShieldCheck,
  Boxes,
  Truck,
  ClipboardCheck,
} from "lucide-react";
import SectionTitle from "@/components/website/section-title";
import { websiteProducts } from "@/data/website/products";

const capabilities = [
  {
    icon: Settings2,
    title: "Custom Manufacturing",
    description: "Product-focused manufacturing based on customer drawings and specifications.",
  },
  {
    icon: Factory,
    title: "Fabrication & Processing",
    description: "Manufacturing workflows designed around material, process and finish requirements.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Inspection",
    description: "Defined inspection checkpoints and quality documentation for orders.",
  },
  {
    icon: Boxes,
    title: "Inventory Management",
    description: "Structured handling of raw materials, work-in-progress and finished goods.",
  },
  {
    icon: ClipboardCheck,
    title: "Production Planning",
    description: "Production order and material planning for customer requirements.",
  },
  {
    icon: Truck,
    title: "Order Dispatch",
    description: "Order preparation, dispatch coordination and delivery updates.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[650px] items-center overflow-hidden lg:min-h-[740px]">
        <Image
          src="https://images.unsplash.com/photo-1567789884554-0b844b597180"
          alt="Industrial manufacturing workshop"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="absolute inset-0 -z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B1420] via-[#111C2B]/90 to-[#111C2B]/35" />

        <div className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-white/80 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-[#E58A32]" />
              Engineering • Manufacturing • Delivery
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Manufacturing
              <span className="block text-[#E58A32]">Built Around</span>
              Your Requirements.
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              From raw material planning and precision fabrication to quality
              inspection and customer delivery, explore manufacturing solutions
              designed around your specifications.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#E58A32] px-7 py-4 text-sm font-bold text-[#111C2B] transition hover:bg-[#F4A34E]"
              >
                Request a Quote <ArrowUpRight size={18} />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore Products <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden w-full max-w-[480px] border-l border-t border-white/20 bg-[#111C2B]/80 p-8 backdrop-blur-lg lg:block">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58A32]">
            Manufacturing workflow
          </p>
          <p className="mt-3 text-lg font-semibold leading-7 text-white">
            Plan. Manufacture. Inspect. Deliver.
          </p>
          <p className="mt-2 text-sm leading-6 text-white/60">
            An integrated approach from material procurement to customer order fulfilment.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionTitle
              eyebrow="Who we are"
              title="A manufacturing partner focused on your requirements."
              description="We bring product specifications, material planning, manufacturing processes and order fulfilment into one connected workflow. Our focus is to build solutions around the needs of each project."
            />
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#E58A32]"
            >
              Discover Our Approach <ArrowRight size={17} />
            </Link>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837"
              alt="Engineer reviewing industrial manufacturing work"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
          <SectionTitle
            eyebrow="What we do"
            title="Manufacturing capabilities"
            description="Explore the connected capabilities supporting product development, production planning and order fulfilment."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-7 transition hover:-translate-y-1 hover:border-[#E58A32]/60"
                >
                  <Icon size={27} className="text-[#E58A32]" />
                  <h3 className="mt-6 text-lg font-bold text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="Product catalogue"
            title="Explore our product range"
            description="A sample catalogue demonstrating how product categories and specifications will be presented."
          />
          <Link
            href="/products"
            className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-[#E58A32]"
          >
            View All Products <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {websiteProducts.map((product) => (
            <Link
              href={`/products/${product.slug}`}
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E58A32]">
                  {product.category}
                </p>
                <h3 className="mt-3 text-xl font-bold text-[var(--foreground)]">
                  {product.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {product.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[var(--foreground)]">
                  View Details <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#111C2B] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58A32]">
              Start a project
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Have a product or manufacturing requirement?
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/65">
              Share your drawings, quantities and specifications to start a
              quotation enquiry.
            </p>
          </div>
          <Link
            href="/quote"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-[#E58A32] px-7 py-4 text-sm font-bold text-[#111C2B]"
          >
            Request a Quote <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
