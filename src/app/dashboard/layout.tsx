import Link from 'next/link';
import { features } from '@/data/cmsData';
import { Brain, LineChart, Camera, Calculator, MessageCircle, Calendar, ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';

const iconMap: Record<string, React.ReactNode> = {
  Brain: <Brain className="w-5 h-5" />,
  LineChart: <LineChart className="w-5 h-5" />,
  Camera: <Camera className="w-5 h-5" />,
  Calculator: <Calculator className="w-5 h-5" />,
  MessageCircle: <MessageCircle className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />
};

export const metadata: Metadata = {
  title: "Dashboard - BulkUp Pro"
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#0d110a] text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#11160d] border-r border-[#2a3422] flex flex-col hidden md:flex">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 text-[color:var(--color-text-muted)] hover:text-white transition-colors text-sm font-semibold mb-8">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <div className="text-2xl font-black mb-8 tracking-tighter">BULK.AI<span className="text-[color:var(--color-brand)]">_</span></div>
          
          <nav className="space-y-2">
            {features.map((feature: any) => (
              <Link 
                key={feature.slug}
                href={`/dashboard/${feature.slug}`}
                className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#1f2918] text-[color:var(--color-text-muted)] hover:text-[color:var(--color-brand)] transition-all font-medium"
              >
                {iconMap[feature.icon]}
                {feature.title}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-[#2a3422]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[color:var(--color-brand)] flex items-center justify-center text-black font-bold">GU</div>
            <div>
              <div className="font-bold text-sm">Guest User</div>
              <div className="text-xs text-[color:var(--color-text-muted)]">Base Protocol</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Mobile Header */}
        <div className="md:hidden p-4 border-b border-[#2a3422] flex justify-between items-center bg-[#11160d]">
          <Link href="/" className="text-[color:var(--color-text-muted)]"><ArrowLeft className="w-5 h-5"/></Link>
          <div className="font-black">BULK.AI</div>
          <div className="w-8 h-8 rounded-full bg-[color:var(--color-brand)] text-black flex items-center justify-center text-xs font-bold">GU</div>
        </div>
        
        <div className="h-full p-4 sm:p-8 lg:p-12 relative z-10 max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
