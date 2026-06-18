import { ReactNode } from 'react';

interface Props {
  title: string;
  subtitle: string;
  emoji?: string;
  actions?: ReactNode;
}

export default function PageHeader({ title, subtitle, emoji, actions }: Props) {
  return (
    <div className="flex items-start justify-between gap-4 mb-6">
      <div className="flex items-center gap-4">
        {emoji && (
          <div className="w-12 h-12 rounded-2xl marigold-gradient flex items-center justify-center text-2xl shadow-md shadow-amber-200 shrink-0">
            {emoji}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-black text-indigo-900 tracking-tight">{title}</h1>
          <p className="text-indigo-400 text-sm mt-0.5">{subtitle}</p>
        </div>
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
