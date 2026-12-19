import Link from "next/link";
import Todo from "@/components/Todo";

export const metadata = {
  title: "Services and pricing",
  description:
    "Fixed monthly plans for Amazon advertising, store management and full management, with a free store assessment and a written scope.",
};

const plans = [
  {
    name: "Advertising",
    items: [
      "Sponsored Products, Brands and Display",
      "Keyword and search term reviews",
      "Bid and budget changes inside your plan",
      "Monthly ad report",
    ],
  },
  {
    name: "Store management",
    featured: true,
    items: [
      "Listings, catalog and A+ Content",
      "Inventory, FBA shipments and replenishment",
      "Orders, returns and refunds within your limits",
      "Account health checks and Seller Support cases",
    ],
  },
  {
    name: "Full management",
    items: [
      "Everything in the two plans before",
      "Pricing, coupons and promotions",
      "Appeal drafts for your approval",
      "Monthly report and planning call",
    ],
  },
];

const covers = [
  ["Listings and catalog", [
    "New listings and edits, variations and flat-file uploads",
    "Images, video and A+ Content, where your permissions allow",
    "Catalog error fixes through Seller Support",
  ]],
  ["Inventory and FBA", [
    "Stock checks and replenishment plans",
    "FBA shipment creation and follow-up",
    "Stranded and excess inventory reviews",
  ]],
  ["Orders, returns and buyer messages", [
    "Order and return monitoring",
    "Refunds only within limits you approve in writing",
    "Order-related replies through Amazon's Buyer-Seller Messaging only",
  ]],
  ["Amazon Ads", [
    "Campaign setup and structure",
    "Keyword and product targeting",
    "Budget changes above the agreed plan need your approval",
  ]],
  ["Account health and appeals", [
    "Daily review of notices and performance targets",
    "Evidence gathering and appeal drafts",
    "You approve each appeal before it is sent",
  ]],
  ["Pricing and reporting", [
    "Price changes, coupons and deals within your limits",
    "Brand Analytics review, where you have Brand Registry",
    "A monthly report on sales, ads and work done",
  ]],
];

const never = [
  "Ask for your main Seller Central password or MFA codes",
  "Offer paid, incentivized or swapped reviews, or ask buyers for positive reviews",
  "Contact buyers outside Amazon's messaging tools, or use buyer details for marketing",
  "Share one seller's data with another seller",
  "Let contractors or freelancers into your account",
  "Promise sales, rankings, appeal approvals or reinstatement. Amazon makes those decisions.",
];

const control = [
  "You choose which permissions we receive",
  "You can remove our access in Seller Central at any time",
  "Large price, ad budget, refund and appeal decisions wait for your approval",
  "When we stop working together, we delete your downloaded data within 30 days",
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-white pb-14 pt-[72px]">
        <div className="wrap flex max-w-[880px] flex-col gap-4">
          <h1 className="text-4xl font-bold leading-[1.1] md:text-[46px]">Services and pricing</h1>
          <p className="text-[19px] text-muted">
            Every engagement starts with a free store assessment and a written scope. You pay a fixed
            monthly fee for the areas you choose. Amazon&apos;s own fees and your ad spend are separate
            and are paid by you directly to Amazon.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="wrap flex flex-col gap-7">
          <h2 className="text-[32px] font-bold">Monthly plans</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`card flex flex-col gap-3.5 ${p.featured ? "!border-2 !border-brand" : ""}`}
              >
                <h3 className="text-[22px] font-bold">{p.name}</h3>
                <div className="font-display text-[32px] font-bold">
                  <Todo>[YOUR PRICE]</Todo>{" "}
                  <span className="text-base font-medium text-muted">per month</span>
                </div>
                <ul className="bullets">
                  {p.items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="card flex flex-col gap-2.5 bg-surface">
            <h3 className="text-lg font-bold">What sets your price</h3>
            <p className="text-[15px] text-muted">
              The number of marketplaces, the number of active products, and how much ad spend we
              manage. We confirm the price in writing before any work starts. Plans run month to
              month, and you can cancel with 30 days&apos; written notice, as our Terms of Service say.
            </p>
            <p className="text-[15px] text-muted">
              One-off projects, such as a listing build or an appeal, are quoted separately.{" "}
              <Todo>[YOUR PRICE or &quot;quoted per project&quot;]</Todo>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="wrap flex flex-col gap-7">
          <h2 className="text-[32px] font-bold">What each service covers</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
            {covers.map(([title, items]) => (
              <div key={title} className="card">
                <h3 className="mb-2.5 text-[19px] font-bold">{title}</h3>
                <ul className="bullets">
                  {items.map((i) => <li key={i}>{i}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="wrap flex flex-wrap gap-6">
          <div className="card flex flex-[1_1_420px] flex-col gap-3">
            <h2 className="text-[26px] font-bold">What we never do</h2>
            <ul className="bullets">{never.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
          <div className="card flex flex-[1_1_420px] flex-col gap-3">
            <h2 className="text-[26px] font-bold">Your control</h2>
            <ul className="bullets">{control.map((i) => <li key={i}>{i}</li>)}</ul>
            <Link href="/#contact" className="btn mt-2 self-start">Book a free assessment</Link>
          </div>
        </div>
      </section>
    </>
  );
}
