'use client';
import { CollectionEntry, DailyCollection, MahaprasadDonor, Banner, Task } from '../lib/store';
import { IndianRupee, Users, Flag, CheckSquare, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';
import StatCard from './StatCard';
import PageHeader from './PageHeader';

interface Props { collections: CollectionEntry[]; daily: DailyCollection[]; mahaprasad: MahaprasadDonor[]; banners: Banner[]; tasks: Task[]; }

const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

const STATUS_COLORS = { Done: '#10B981', 'In Progress': '#F59E0B', Pending: '#6366F1' };

export default function Dashboard({ collections, daily, mahaprasad, banners, tasks }: Props) {
  const collTotal  = collections.reduce((s, c) => s + c.amount, 0);
  const dailyTotal = daily.reduce((s, d) => s + d.cash + d.online, 0);
  const grand      = collTotal + dailyTotal;
  const cash       = collections.filter(c => c.mode === 'Cash').reduce((s, c) => s + c.amount, 0);
  const online     = collections.filter(c => c.mode === 'Online').reduce((s, c) => s + c.amount, 0);
  const djBudget   = 47500;
  const pct        = Math.min(100, (grand / djBudget) * 100);

  const topDonors  = [...collections].sort((a, b) => b.amount - a.amount).slice(0, 7);
  const pieData    = [{ name: 'Cash', value: cash }, { name: 'Online', value: online }];
  const PIE_COLORS = ['#F59E0B', '#4F46E5'];

  const taskGroups = ['Done', 'In Progress', 'Pending'].map(s => ({
    label: s, count: tasks.filter(t => t.status === s).length,
    color: STATUS_COLORS[s as keyof typeof STATUS_COLORS],
  }));

  const recentCollections = [...collections].reverse().slice(0, 5);

  return (
    <div className="space-y-6 page-enter">
      <PageHeader title="Dashboard" subtitle="Ganesh Utsav 2026 — Live Overview" emoji="🎉" />

      {/* Stats row */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Collected" value={fmt(grand)} sub={`${fmt(collTotal)} + daily`} icon={IndianRupee} variant="gold" />
        <StatCard label="Donors" value={collections.length} sub={`${daily.length} daily entries`} icon={Users} variant="indigo" />
        <StatCard label="Banners Placed" value={`${banners.filter(b=>b.status==='Placed').length}/${banners.length}`} sub="Click to update status" icon={Flag} variant="emerald" />
        <StatCard label="Tasks Done" value={`${tasks.filter(t=>t.status==='Done').length}/${tasks.length}`} sub="Tap task to cycle" icon={CheckSquare} variant="crimson" />
      </div>

      {/* DJ Budget bar */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-amber-500" />
            <span className="font-bold text-indigo-800 text-sm">DJ Budget Progress</span>
          </div>
          <span className="text-sm font-black text-indigo-900 tabular">{fmt(grand)} <span className="text-indigo-300 font-normal">of {fmt(djBudget)}</span></span>
        </div>
        <div className="w-full bg-indigo-50 rounded-full h-3 mt-3 overflow-hidden">
          <div
            className="h-3 rounded-full marigold-gradient transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <p className="text-xs text-indigo-400">{pct.toFixed(1)}% of ₹45k–50k DJ budget covered</p>
          <p className="text-xs text-indigo-400">{fmt(djBudget - grand)} remaining</p>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Pie */}
        <div className="card p-5">
          <h3 className="font-bold text-indigo-800 text-sm mb-4">Cash vs Online Split</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={4} strokeWidth={0}>
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={(v: unknown) => fmt(Number(v))} contentStyle={{ border: 'none', borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.10)', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-6">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: PIE_COLORS[i] }} />
                <span className="text-xs text-indigo-500">{d.name}</span>
                <span className="text-xs font-bold text-indigo-800 tabular">{fmt(d.value)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar – top donors */}
        <div className="card p-5">
          <h3 className="font-bold text-indigo-800 text-sm mb-4">Top Donors</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={topDonors} layout="vertical" margin={{ left: 0, right: 16, top: 0, bottom: 0 }}>
              <XAxis type="number" tick={{ fontSize: 10, fill: '#94A3B8' }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#6366F1' }} width={110} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v: unknown) => fmt(Number(v))} contentStyle={{ border: 'none', borderRadius: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.10)', fontSize: 12 }} />
              <Bar dataKey="amount" fill="#F59E0B" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Task status + recent collections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Task bubbles */}
        <div className="card p-5">
          <h3 className="font-bold text-indigo-800 text-sm mb-4">Task Overview</h3>
          <div className="space-y-3">
            {taskGroups.map(g => (
              <div key={g.label} className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: g.color }} />
                <div className="flex-1 bg-indigo-50 rounded-full h-2 overflow-hidden">
                  <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${tasks.length ? (g.count/tasks.length)*100 : 0}%`, background: g.color }} />
                </div>
                <span className="text-xs font-bold text-indigo-700 tabular w-6 text-right">{g.count}</span>
                <span className="text-xs text-indigo-400 w-20">{g.label}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-indigo-50">
            <p className="text-xs text-indigo-400">
              {tasks.filter(t=>t.status==='Done').length} of {tasks.length} tasks completed
            </p>
          </div>
        </div>

        {/* Recent collections */}
        <div className="card p-5">
          <h3 className="font-bold text-indigo-800 text-sm mb-4">Recent Collections</h3>
          <div className="space-y-2">
            {recentCollections.map(c => (
              <div key={c.id} className="flex items-center justify-between py-2 border-b border-indigo-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-xs font-black text-indigo-400">
                    {c.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-indigo-800 leading-tight">{c.name}</p>
                    <p className="text-[11px] text-indigo-400">{c.remarks || c.mode}</p>
                  </div>
                </div>
                <span className="font-black text-sm text-amber-600 tabular">{fmt(c.amount)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
