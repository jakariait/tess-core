import Link from "next/link";

const linkClass = "text-brand-pale hover:text-white";

export default function Footer() {
  return (
    <footer className="bg-ink pb-8 pt-14 text-slate-200">
      <div className="wrap flex flex-col gap-8">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-7 text-[15px]">
          <div className="flex flex-col gap-2">
            <strong className="font-display text-lg text-white">Tess Core LLC</strong>
            <span>1012 Marquez Place Ste 106-B, Santa Fe, NM 87505, United States</span>
            <span>Operations team in Dhaka, Bangladesh</span>
          </div>
          <div className="flex flex-col gap-2">
            <strong className="text-white">Company</strong>
            <Link href="/services" className={linkClass}>Services and pricing</Link>
            <Link href="/client-stories" className={linkClass}>Client stories</Link>
            <Link href="/#about" className={linkClass}>About</Link>
            <Link href="/#contact" className={linkClass}>Contact</Link>
          </div>
          <div className="flex flex-col gap-2">
            <strong className="text-white">Legal and security</strong>
            <Link href="/privacy" className={linkClass}>Privacy policy</Link>
            <Link href="#" className={linkClass}>Terms of service</Link>
            <Link href="/security" className={linkClass}>Data security</Link>
          </div>
          <div className="flex flex-col gap-2">
            <strong className="text-white">Contact</strong>
            <a href="mailto:support@tesscore.com" className={linkClass}>support@tesscore.com</a>
            <span>+880 1743-214111</span>
          </div>
        </div>
        <p className="border-t border-[#33415C] pt-5 text-[13px] text-slate-300">
          Tess Core LLC is an independent service provider. It is not Amazon and is not endorsed by
          Amazon. Amazon, Seller Central and related marks are trademarks of Amazon.com, Inc. or its
          affiliates. © {new Date().getFullYear()} Tess Core LLC.
        </p>
      </div>
    </footer>
  );
}
