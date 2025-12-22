import Link from 'next/link';
import { LucideIcon } from 'lucide-react';
import Image from 'next/image';
interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  href: string;
  color?: "blue" | "orange";
  children?: React.ReactNode;
}

export default function StatCard({ title, value, icon: Icon, href, color = "blue", children }: StatCardProps) {
  const accent = color === "orange" ? "border-orange-500/20" : "border-blue-500/20";
  const iconTheme = color === "orange" ? "bg-orange-500/10 text-orange-500" : "bg-blue-500/10 text-blue-500";
  return (
    <Link href={href} className="block h-full w-[45%]">
      <div className={`relative h-full w-full bg-dark p-8 rounded-2xl 
        border ${accent} transition-all duration-300 hover:bg-[#000] 
        flex flex-col justify-between group`}>
        <div className="absolute right-4 top-4 opacity-5 grayscale brightness-200">
          <Image src="/Logo.png" alt="CAGS" width={80} height={35} />
        </div>
        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-[16px] font-bold text-white uppercase tracking-[3px]">{title}</p>
              <h3 className="text-5xl font-extrabold text-white tracking-tighter leading-tight">
                {value.toLocaleString()}
              </h3>
            </div>
            <div className={`p-4 rounded-xl border border-white/5 ${iconTheme}`}>
              <Icon size={28} strokeWidth={1.5} />
            </div>
          </div>
          <div className="w-full">
            {children}
          </div>
        </div>
        <div className="mt-8 flex items-center text-[14px] font-normal text-white 
        tracking-[2px] group-hover:text-white transition-all">
          View Listening <span className="ml-2">→</span>
        </div>
      </div>
    </Link>
  );
}