import Link from "next/link";
import { siteMetadata } from "@/data/cmsData";

export default function Footer() {
  return (
    <footer className="py-12 bg-black border-t border-[color:var(--color-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm text-[color:var(--color-text-muted)]">
        <div className="mb-4 md:mb-0">
          <Link href="/" className="font-black text-white tracking-widest text-lg">
            BULK<span className="text-[color:var(--color-brand)]">UP</span> PRO
          </Link>
        </div>
        
        <div className="flex gap-8 mb-4 md:mb-0">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Contact Support</Link>
        </div>
        
        <div className="text-xs">
          &copy; {new Date().getFullYear()} {siteMetadata.title}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
