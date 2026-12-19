import Todo from "@/components/Todo";
import LegalSection, { P, UL } from "@/components/LegalSection";

export const metadata = {
  title: "Data security",
  description:
    "How Tess Core LLC protects seller information and buyer personal information while managing Amazon stores, following Amazon's Data Protection Policy.",
};

export default function SecurityPage() {
  return (
    <section className="pb-20 pt-16">
      <div className="wrap flex max-w-[860px] flex-col gap-[30px]">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-bold leading-[1.1] md:text-[44px]">
            Data security and Amazon information protection
          </h1>
          <P>
            Last updated: <Todo>[the date this page goes live]</Todo>
          </P>
          <P>
            This page describes how Tess Core LLC protects seller information and buyer personal
            information that we can see while managing Amazon stores. It follows Amazon&apos;s Data
            Protection Policy and Acceptable Use Policy.
          </P>
        </div>

        <LegalSection title="1. Seller-granted access only">
          <P>
            Sellers authorize us through Amazon&apos;s Solution Provider process, for the scope in their
            agreement. We never ask for a seller&apos;s main password or MFA codes. Sellers keep
            ownership of their account and can remove our access at any time.
          </P>
        </LegalSection>

        <LegalSection title="2. Who has access">
          <P>
            Four employees, and nobody else: MD Shahriar Sakib (owner), Edris Ahmed Tonmoy
            (inventory), MD Sohanur Rahaman (advertising) and MD Mahfuzur Rahman (account health and
            Seller Support). Contractors and freelancers never get access. Each person has their own
            login with only the permissions their role needs. Logins are never shared.
          </P>
        </LegalSection>

        <LegalSection title="3. Logins and passwords">
          <UL>
            <li>Multi-factor authentication on every Amazon and business account that supports it</li>
            <li>Strong, unique passwords of at least 12 characters, stored only in an encrypted password manager</li>
            <li>Passwords and MFA codes are never written in documents, spreadsheets, email or chat</li>
            <li>Access is reviewed every quarter, and whenever a role changes or an engagement ends <Todo>confirm quarterly</Todo></li>
          </UL>
        </LegalSection>

        <LegalSection title="4. Encryption">
          <UL>
            <li><strong>Stored data:</strong> BitLocker or equivalent full-disk encryption (AES) on all four work computers</li>
            <li><strong>Data in transit:</strong> we access Amazon and move client files only over encrypted connections (HTTPS with TLS 1.2 or higher). We do not send client data by unencrypted email attachments or public file links. <Todo>confirm</Todo></li>
          </UL>
        </LegalSection>

        <LegalSection title="5. Work computers and networks">
          <UL>
            <li>Password-protected user accounts with automatic screen lock</li>
            <li>Operating system and security updates installed promptly; critical updates within 7 days <Todo>confirm</Todo></li>
            <li>Antivirus or endpoint protection that staff cannot switch off</li>
            <li>No public or shared computers, no unapproved USB drives, and only secured networks</li>
          </UL>
        </LegalSection>

        <LegalSection title="6. Downloaded reports">
          <P>
            We download reports only when a task needs them, keep them only on the encrypted work
            computers, and never move them to personal accounts, public file-sharing sites or other
            companies.
          </P>
        </LegalSection>

        <LegalSection title="7. Buyer personal information">
          <UL>
            <li>Accessed only when an order task needs it, and used only for that task</li>
            <li>Buyers are contacted only through Amazon&apos;s Buyer-Seller Messaging, about their order</li>
            <li>Never used for marketing and never shared outside the seller&apos;s account</li>
            <li>Any buyer personal information saved on our computers is deleted within 30 days after the order is delivered, unless the law requires longer</li>
          </UL>
        </LegalSection>

        <LegalSection title="8. Retention and secure deletion">
          <P>
            When an engagement ends, we remove our Seller Central access and delete the seller&apos;s
            downloaded information within 30 days, including any copies and backups, unless the law
            requires us to keep it. We record each deletion and can confirm it in writing.
          </P>
        </LegalSection>

        <LegalSection title="9. When someone leaves or changes role">
          <P>
            On the same day, we remove their Seller Central, password manager and business system
            access, and remove client files from their computer. <Todo>confirm same day</Todo>
          </P>
        </LegalSection>

        <LegalSection title="10. Security incidents">
          <P>
            A security incident includes unauthorized access, a stolen or exposed password, a lost
            computer, malware, or client information sent to the wrong person. When we find one, we:
          </P>
          <UL>
            <li>Contain it immediately: change passwords, remove access and isolate the affected computer</li>
            <li><strong>Notify Amazon and the affected sellers within 24 hours of finding it</strong></li>
            <li>Investigate what information and which clients were affected</li>
            <li>Keep records of the incident, what we did, and the changes we made to prevent it happening again</li>
            <li>Notify authorities where the law requires</li>
          </UL>
          <P>
            Our incident contact is MD Shahriar Sakib, owner, at support@tesscore.com and +880
            1743-214111. <Todo>confirm, or name another person</Todo>
          </P>
        </LegalSection>

        <LegalSection title="11. What we ask of sellers">
          <UL>
            <li>Keep your main password and MFA methods private</li>
            <li>Review the permissions you give us, and remove any you no longer need</li>
            <li>Tell us at once if you see activity you do not recognize</li>
          </UL>
        </LegalSection>

        <LegalSection title="12. Contact">
          <P>
            Security questions or reports: support@tesscore.com, +880 1743-214111. Tess Core LLC, 1012
            Marquez Place Ste 106-B, Santa Fe, NM 87505, United States.
          </P>
        </LegalSection>
      </div>
    </section>
  );
}
