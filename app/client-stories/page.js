import Link from "next/link";
import Todo from "@/components/Todo";

export const metadata = {
  title: "Client stories",
  description:
    "Two Amazon stores managed by Tess Core LLC, with figures from each client's own Amazon Ads reports and shared with written permission.",
};

const stories = [
  {
    id: "revive7",
    name: "Revive7",
    meta: "Amazon Canada · Ongoing · Full store management",
    intro:
      "We run Revive7's Amazon Canada store day to day, including listings, inventory, account health and advertising. The work is led by our owner, MD Shahriar Sakib.",
    metrics: [
      ["CAD 61,234", "ad spend"],
      ["CAD 393,680", "sales Amazon Ads credited to ads"],
      ["6.43", "return on ad spend (sales ÷ spend)"],
      ["5,216", "orders credited to ads"],
    ],
    period: "Period: February to March 2025.",
  },
  {
    id: "drink-botanicals-ireland",
    name: "Drink Botanicals Ireland",
    meta: "Amazon UK · Since 2022 · Store and advertising management",
    intro:
      "We manage the Amazon UK store and advertising for Drink Botanicals Ireland, a brand of dried fruit and botanical drink garnishes.",
    metrics: [
      ["£245,201", "ad spend", true],
      ["£888,736", "sales Amazon Ads credited to ads", true],
      ["3.62", "return on ad spend (sales ÷ spend)"],
      ["57,126", "orders credited to ads"],
    ],
    period: "Period: February to March 2024.",
  },
];

export default function ClientStoriesPage() {
  return (
    <>
      <section className="bg-white pb-14 pt-[72px]">
        <div className="wrap flex max-w-[880px] flex-col gap-4">
          <h1 className="text-4xl font-bold leading-[1.1] md:text-[46px]">Client stories</h1>
          <p className="text-[19px] text-muted">
            Two stores we manage today. Each story is shared with the client&apos;s written permission,
            and each figure comes from the client&apos;s own Amazon reports for the period named.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="wrap flex flex-col gap-8">
          {stories.map((s) => (
            <article key={s.id} id={s.id} className="card flex scroll-mt-4 flex-col gap-5 !p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-[32px] font-bold">{s.name}</h2>
                <span className="text-sm font-semibold text-brand">{s.meta}</span>
              </div>
              <p className="max-w-[820px] text-muted">{s.intro}</p>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
                {s.metrics.map(([value, label, check]) => (
                  <div key={label} className="rounded-[10px] bg-surface p-[18px]">
                    <div className="font-display text-[28px] font-bold">
                      {value} {check && <Todo>check £ or $</Todo>}
                    </div>
                    <p className="text-sm text-muted">{label}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted">
                {s.period} Source: the client&apos;s Amazon Ads console. Sales are as Amazon Ads
                attributes them.
              </p>
            </article>
          ))}

          <div className="card flex flex-col gap-2 bg-surface">
            <h3 className="text-lg font-bold">About these results</h3>
            <p className="text-[15px] text-muted">
              Each store is different. Results depend on the product, category, price, competition, ad
              budget and Amazon&apos;s own systems. Past results do not promise future results, and we
              never share one client&apos;s data with another.
            </p>
          </div>
          <Link href="/#contact" className="btn self-start">Talk to us about your store</Link>
        </div>
      </section>
    </>
  );
}
