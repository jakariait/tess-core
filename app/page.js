import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Todo from "@/components/Todo";

const stats = [
  { value: "4", label: "named employees can access seller data" },
  { value: "0", label: "contractors or freelancers with access" },
  { value: "MFA", label: "on every account we use for your store" },
  { value: "30 days", label: "to delete your downloaded data after we stop working together" },
];

const manage = [
  ["Listings and catalog", "Listing creation and edits, variations, flat files, images and A+ Content."],
  ["Inventory and FBA", "Stock monitoring, replenishment plans, FBA shipments and stranded inventory."],
  ["Orders and returns", "Order monitoring, returns and refunds within limits you approve in writing."],
  ["Amazon Ads", "Campaign setup, targeting, bids and budgets inside the plan you approve."],
  ["Pricing and promotions", "Price changes, coupons and deals within the limits you set."],
  ["Account health", "Daily checks on performance notices and policy alerts, with a plan for each."],
  ["Seller Support and appeals", "Cases, evidence and appeal drafts. You approve every appeal before it is sent."],
  ["Reporting", "A monthly report on sales, ad results and the work we did."],
];

const steps = [
  ["Free assessment", "We review your store and agree a written scope and price."],
  ["You authorize us", "Through Amazon's Solution Provider process. We never ask for your main password."],
  ["Least access", "Each specialist gets only the permissions their part of the work needs."],
  ["Agreed work only", "Big price, budget or appeal decisions wait for your approval."],
  ["Monthly review", "You get a report and a call to plan the next month."],
  ["Clean exit", "When we stop, our access is removed and your files are deleted within 30 days."],
];

const team = [
  ["MD Shahriar Sakib", "Owner, Amazon e-commerce specialist"],
  ["Edris Ahmed Tonmoy", "Inventory management specialist"],
  ["MD Sohanur Rahaman", "Advertising specialist"],
  ["MD Mahfuzur Rahman", "Account health and Seller Support specialist"],
];

const work = [
  {
    tag: "Amazon Canada, ongoing",
    name: "Revive7",
    text: "Full store management and advertising. 6.43 return on ad spend in February and March 2025.",
  },
  {
    tag: "Amazon UK, since 2022",
    name: "Drink Botanicals Ireland",
    text: "Store and advertising management for a botanical garnish brand.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-white pb-[72px] pt-[88px]">
        <div className="wrap flex flex-wrap items-center gap-12">
          <div className="flex flex-[1_1_520px] flex-col gap-[22px]">
            <div className="eyebrow">Amazon Seller Central account management</div>
            <h1 className="text-4xl font-bold leading-[1.08] md:text-[52px]">
              Day-to-day Amazon store management, through access you control
            </h1>
            <p className="max-w-[600px] text-[19px] text-muted">
              We manage listings, inventory, advertising and account health for third-party Amazon
              sellers. You authorize us through Amazon&apos;s Solution Provider process, choose the
              permissions we get, and can remove them at any time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/#contact" className="btn">Book a consultation</Link>
              <Link href="/services" className="ghost">See services and pricing</Link>
            </div>
          </div>
          <div className="card grid flex-[1_1_360px] grid-cols-2 gap-5 bg-surface">
            {stats.map((s) => (
              <div key={s.value}>
                <div className="font-display text-[34px] font-bold">{s.value}</div>
                <p className="text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we manage */}
      <section className="py-20">
        <div className="wrap flex flex-col gap-8">
          <div className="flex max-w-[720px] flex-col gap-2.5">
            <h2 className="text-4xl font-bold">What we manage for you</h2>
            <p className="text-muted">
              Each engagement has a written scope. We only work on the areas you agree to, with the
              permissions those areas need.
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5">
            {manage.map(([title, text]) => (
              <div key={title} className="card">
                <h3 className="mb-2 text-[19px] font-bold">{title}</h3>
                <p className="text-[15px] text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-white py-20">
        <div className="wrap flex flex-col gap-8">
          <h2 className="text-4xl font-bold">How we work</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
            {steps.map(([title, text], i) => (
              <div key={title} className="flex gap-4">
                <div className="font-display text-[22px] font-bold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="text-[15px] text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / team */}
      <section id="about" className="scroll-mt-4 py-20">
        <div className="wrap flex flex-col gap-7">
          <div className="flex max-w-[760px] flex-col gap-2.5">
            <h2 className="text-4xl font-bold">The team with access to your store</h2>
            <p className="text-muted">
              Tess Core LLC is a New Mexico limited liability company, founded in 2019. Our operations
              team works from Dhaka, Bangladesh. These four employees are the only people who can
              access seller data.
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
            {team.map(([name, role]) => (
              <div key={name} className="card flex flex-col gap-3">
                {/* Replace with <Image src="/team/name.jpg" ... /> */}
                <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-brand-tint text-sm text-muted">
                  Photo
                </div>
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="text-sm text-muted">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data protection banner */}
      <section className="bg-ink py-[72px] text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-10">
          <div className="flex flex-[1_1_520px] flex-col gap-3">
            <h2 className="text-[32px] font-bold">How we protect your data</h2>
            <p className="text-slate-300">
              Individual logins with MFA, an encrypted password manager, full-disk encryption on every
              work computer, encrypted connections only, and a 24-hour incident notice to you and to
              Amazon.
            </p>
          </div>
          <Link href="/security" className="btn !bg-white !text-ink hover:!bg-brand-pale">
            Read our data security practices
          </Link>
        </div>
      </section>

      {/* Recent work */}
      <section className="py-20">
        <div className="wrap flex flex-col gap-7">
          <h2 className="text-4xl font-bold">Recent client work</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
            {work.map((w) => (
              <div key={w.name} className="card flex flex-col gap-2.5">
                <div className="text-[13px] font-semibold uppercase tracking-[0.06em] text-brand">{w.tag}</div>
                <h3 className="text-[22px] font-bold">{w.name}</h3>
                <p className="text-muted">{w.text}</p>
                <Link href="/client-stories">Read the story</Link>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted">
            Shown with each client&apos;s written permission. Past results do not promise future results.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-4 bg-white py-20">
        <div className="wrap flex flex-wrap gap-12">
          <div className="flex flex-[1_1_340px] flex-col gap-3.5">
            <h2 className="text-4xl font-bold">Talk to us</h2>
            <p className="text-muted">
              Tell us about your store. We reply by email within two business days.{" "}
              <Todo>Confirm reply time</Todo>
            </p>
            <p>
              <strong>Email:</strong> <a href="mailto:support@tesscore.com">support@tesscore.com</a>
            </p>
            <p>
              <strong>Phone and WhatsApp (Dhaka office):</strong> +880 1743-214111
            </p>
            <p>
              <strong>Registered address:</strong> 1012 Marquez Place Ste 106-B, Santa Fe, NM 87505,
              United States
            </p>
            <p className="rounded-lg bg-note-bg p-3 text-sm text-note-text">
              Never send us your Seller Central password or MFA codes. We will never ask for them.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
