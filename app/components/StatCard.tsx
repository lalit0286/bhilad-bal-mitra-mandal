import { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  value: string | number;
  sub?: string;
  icon: LucideIcon;
  variant?: 'gold' | 'indigo' | 'emerald' | 'crimson';
}

const variants = {
  gold:    { card: 'bg-amber-500 stat-glow', icon: 'bg-amber-400/40', text: 'text-white', sub: 'text-amber-100', label: 'text-amber-100' },
  indigo:  { card: 'bg-white border border-indigo-100', icon: 'bg-indigo-50', text: 'text-indigo-900', sub: 'text-indigo-400', label: 'text-indigo-400' },
  emerald: { card: 'bg-white border border-indigo-100', icon: 'bg-emerald-50', text: 'text-indigo-900', sub: 'text-indigo-400', label: 'text-indigo-400' },
  crimson: { card: 'bg-white border border-indigo-100', icon: 'bg-red-50', text: 'text-indigo-900', sub: 'text-indigo-400', label: 'text-indigo-400' },
};

const iconColors = {
  gold: 'text-white',
  indigo: 'text-indigo-500',
  emerald: 'text-emerald-500',
  crimson: 'text-red-500',
};

export default function StatCard({ label, value, sub, icon: Icon, variant = 'indigo' }: Props) {
  const v = variants[variant];
  return (
    <div className={`rounded-2xl p-5 ${v.card}`}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${v.icon}`}>
        <Icon size={20} className={iconColors[variant]} />
      </div>
      <p className={`text-2xl font-black tabular ${v.text}`}>{value}</p>
      <p className={`text-xs font-bold uppercase tracking-wider mt-1 ${v.label}`}>{label}</p>
      {sub && <p className={`text-xs mt-0.5 ${v.sub}`}>{sub}</p>}
    </div>
  );
}
