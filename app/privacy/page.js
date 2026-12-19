import Link from "next/link";
import Todo from "@/components/Todo";
import LegalSection, { P, UL } from "@/components/LegalSection";

export const metadata = {
  title: "Privacy policy",
  description:
    "How Tess Core LLC collects, uses, stores, protects, shares and deletes information from website visitors and the Amazon sellers it works for.",
};

export default function PrivacyPage() {
  return (
    <section className="pb-20 pt-16">
      <div className="wrap flex max-w-[860px] flex-col gap-[30px]">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold leading-[1.1] md:text-[44px]">Privacy policy</h1>
          <P>
            Effective date: <Todo>[the date this page goes live, for example 20 December 2026]</Todo>
          </P>
          <P>
            This policy explains how Tess Core LLC (&quot;we&quot;, &quot;us&quot;) collects, uses,
            stores, protects, shares and deletes information when you visit tesscore.com or use our
            Amazon store management services.
          </P>
        </div>

        <LegalSection title="1. Who we are">
          <P>
            Tess Core LLC is a New Mexico limited liability company, registered at 1012 Marquez Place
            Ste 106-B, Santa Fe, NM 87505, United States. Our operations team works from Dhaka,
            Bangladesh. Tess Core LLC is responsible for the information described in this policy.
            Contact: support@tesscore.com, +880 1743-214111.
          </P>
        </LegalSection>

        <LegalSection title="2. Information we collect">
          <UL>
            <li><strong>From our website:</strong> the name, business email, company, country, marketplace, phone number and message you send in our contact form or when you book a call.</li>
            <li><strong>From sellers we work for:</strong> information in the seller&apos;s Amazon account that the seller allows us to access, such as listings, inventory, advertising, orders, returns, performance notices and reports.</li>
            <li><strong>Buyer information:</strong> some order tasks show buyer names, shipping addresses or messages. We access this only when a task needs it.</li>
            <li><strong>Files you send us:</strong> product details, images, invoices, brand documents and similar files you share for the work.</li>
            <li><strong>Technical data:</strong> basic information our website tools collect, as section 10 explains.</li>
          </UL>
        </LegalSection>

        <LegalSection title="3. How we use it">
          <UL>
            <li>To reply to inquiries and prepare proposals</li>
            <li>To deliver the services in each seller&apos;s written scope</li>
            <li>To send reports and invoices to the seller</li>
            <li>To meet legal, tax and security obligations</li>
          </UL>
          <P>
            We use Amazon information only to provide services to the seller who authorized us. We do
            not use it for our own marketing, do not sell it, and do not combine one seller&apos;s data
            with another&apos;s.
          </P>
        </LegalSection>

        <LegalSection title="4. How sellers give us access">
          <P>
            Sellers authorize us through Amazon&apos;s Solution Provider process and choose the
            permissions we receive. We never ask for a seller&apos;s main Seller Central password or MFA
            codes. A seller can remove our access in Seller Central at any time.
          </P>
        </LegalSection>

        <LegalSection title="5. Who can see the information">
          <P>
            Only four Tess Core LLC employees can access seller and buyer information: MD Shahriar
            Sakib, Edris Ahmed Tonmoy, MD Sohanur Rahaman and MD Mahfuzur Rahman. Each has an
            individual login with only the permissions their work needs. Contractors and freelancers
            never get access.
          </P>
        </LegalSection>

        <LegalSection title="6. Buyer information">
          <UL>
            <li>We use buyer information only to complete the order task it was needed for, such as a return, refund or delivery issue.</li>
            <li>We contact buyers only through Amazon&apos;s Buyer-Seller Messaging, and only about their order.</li>
            <li>We never use buyer information for marketing, never share it outside the seller&apos;s account, and never keep it in spreadsheets or shared drives.</li>
            <li>If a buyer&apos;s personal information is ever saved on our computers, for example inside a downloaded report, we delete it within 30 days after the order is delivered, unless the law requires us to keep it longer.</li>
          </UL>
        </LegalSection>

        <LegalSection title="7. Sharing">
          <P>
            We do not sell or rent information. We share it only with the seller it belongs to, with
            Amazon when the work requires it, with the service providers named in section 10 for our
            own website and booking, and with authorities when the law requires it.
          </P>
        </LegalSection>

        <LegalSection title="8. How we protect it">
          <UL>
            <li>Multi-factor authentication on Amazon and business accounts</li>
            <li>An encrypted password manager. Passwords are never kept in documents, spreadsheets, email or chat.</li>
            <li>BitLocker or equivalent full-disk encryption on every work computer, with automatic screen lock</li>
            <li>Encrypted connections (HTTPS with TLS 1.2 or higher) for every system that holds or sends client information <Todo>confirm</Todo></li>
            <li>Current security updates and endpoint protection on every work computer</li>
          </UL>
          <P>
            Our <Link href="/security" className="underline">Data Security page</Link> has more detail.
          </P>
        </LegalSection>

        <LegalSection title="9. How long we keep it, and how we delete it">
          <UL>
            <li><strong>Buyer personal information:</strong> deleted within 30 days after the order is delivered, unless the law requires longer.</li>
            <li><strong>Seller information we downloaded:</strong> deleted within 30 days after the engagement ends, or sooner if the seller asks or removes our access.</li>
            <li><strong>Website inquiries:</strong> kept for up to 24 months if no engagement follows <Todo>confirm period</Todo>.</li>
            <li><strong>Contracts and invoices:</strong> kept for as long as tax law requires.</li>
          </UL>
          <P>
            Deletion means permanently removing the files from our computers, our password manager and
            any backups or copies. We record each deletion internally and can confirm it to the seller
            in writing.
          </P>
        </LegalSection>

        <LegalSection title="10. Website tools and cookies">
          <P>
            Our website uses Google Tag Manager, Calendly for booking calls, and WhatsApp links for
            contact. These services may set cookies or collect basic technical information, such as
            your browser type and pages visited, under their own privacy policies. You can block
            cookies in your browser settings.
          </P>
        </LegalSection>

        <LegalSection title="11. International processing">
          <P>
            Our company is registered in the United States and our team works in Bangladesh, so
            information is accessed from Bangladesh. We apply the same protections described in this
            policy wherever we work.
          </P>
        </LegalSection>

        <LegalSection title="12. Security incidents">
          <P>
            If we find that seller or buyer information may have been accessed without permission, we
            contain it at once and notify the affected sellers and Amazon within 24 hours of finding
            it. We notify authorities where the law requires.
          </P>
        </LegalSection>

        <LegalSection title="13. Your choices and rights">
          <P>
            You can ask us to show, correct or delete the information we hold about you, or to stop
            using it, by emailing support@tesscore.com. We reply within 30 days. If you are in the UK
            or the European Economic Area, you can also complain to your local data protection
            authority.
          </P>
        </LegalSection>

        <LegalSection title="14. Changes to this policy">
          <P>
            We will post any change on this page with a new effective date, and tell active clients by
            email about important changes.
          </P>
        </LegalSection>

        <LegalSection title="15. Contact">
          <P>
            Tess Core LLC, 1012 Marquez Place Ste 106-B, Santa Fe, NM 87505, United States. Email
            support@tesscore.com. Phone and WhatsApp +880 1743-214111.
          </P>
        </LegalSection>
      </div>
    </section>
  );
}
