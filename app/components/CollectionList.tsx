'use client';
import { useState } from 'react';
import { CollectionEntry, PaymentMode, save, STORAGE_KEYS } from '../lib/store';
import { Plus, Pencil, Trash2, Search, Download, X, IndianRupee } from 'lucide-react';
import * as XLSX from 'xlsx';
import PageHeader from './PageHeader';
import StatCard from './StatCard';

const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;
const ModeBadge = ({ mode }: { mode: PaymentMode }) => (
  <span className={`badge ${mode === 'Cash' ? 'badge-cash' : mode === 'Online' ? 'badge-online' : 'badge-both'}`}>{mode}</span>
);

function EntryForm({ form, setForm, onSave, onCancel, isEdit }: {
  form: Partial<CollectionEntry>; setForm: (f: Partial<CollectionEntry>) => void;
  onSave: () => void; onCancel: () => void; isEdit: boolean;
}) {
  return (
    <div className="card" style={{ border: '1.5px solid #FCD34D', padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <h3 style={{ fontWeight: 800, color: '#1E1B4B', fontSize: 15 }}>{isEdit ? 'Edit Entry' : 'New Collection Entry'}</h3>
        <button onClick={onCancel} style={{ width: 28, height: 28, borderRadius: 8, border: 'none', background: '#EEF2FF', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6366F1' }}><X size={14} /></button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div className="form-group" style={{ gridColumn: '1 / -1' }}>
          <label className="form-label">Name / Business</label>
          <input className="form-input" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Hotel Samrajya" />
        </div>
        <div className="form-group">
          <label className="form-label">Amount (₹)</label>
          <input className="form-input" type="number" value={form.amount || ''} onChange={e => setForm({ ...form, amount: Number(e.target.value) })} placeholder="0" />
        </div>
        <div className="form-group">
          <label className="form-label">Payment Mode</label>
          <select className="form-input" value={form.mode} onChange={e => setForm({ ...form, mode: e.target.value as PaymentMode })}>
            <option>Cash</option><option>Online</option><option>Both</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Date</label>
          <input className="form-input" type="date" value={form.date || ''} onChange={e => setForm({ ...form, date: e.target.value })} />
        </div>
        <div className="form-group">
          <label className="form-label">Remarks</label>
          <input className="form-input" value={form.remarks || ''} onChange={e => setForm({ ...form, remarks: e.target.value })} placeholder="Optional" />
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
        <button className="btn-primary" onClick={onSave}>{isEdit ? 'Update Entry' : 'Add Entry'}</button>
        <button className="btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}

export default function CollectionList({ data, setData }: { data: CollectionEntry[]; setData: (d: CollectionEntry[]) => void }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'All' | PaymentMode>('All');
  const [editing, setEditing] = useState<CollectionEntry | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Partial<CollectionEntry>>({ mode: 'Cash', date: new Date().toISOString().split('T')[0] });

  const save_ = (u: CollectionEntry[]) => { setData(u); save(STORAGE_KEYS.collections, u); };
  const filtered = data.filter(c =>
    (filter === 'All' || c.mode === filter) &&
    (c.name.toLowerCase().includes(search.toLowerCase()) || (c.remarks||'').toLowerCase().includes(search.toLowerCase()))
  );
  const total     = filtered.reduce((s, c) => s + c.amount, 0);
  const cashTot   = filtered.filter(c => c.mode === 'Cash').reduce((s, c) => s + c.amount, 0);
  const onlineTot = filtered.filter(c => c.mode === 'Online').reduce((s, c) => s + c.amount, 0);

  const openAdd  = () => { setEditing(null); setForm({ mode: 'Cash', date: new Date().toISOString().split('T')[0] }); setShowForm(true); };
  const openEdit = (c: CollectionEntry) => { setEditing(c); setForm({ ...c }); setShowForm(true); };
  const close    = () => { setShowForm(false); setEditing(null); };

  const handleSave = () => {
    if (!form.name || !form.amount) return;
    if (editing) {
      save_(data.map(c => c.id === editing.id ? { ...c, ...form, amount: Number(form.amount) } as CollectionEntry : c));
    } else {
      save_([...data, { id: Date.now().toString(), srNo: data.length + 1, name: form.name!, amount: Number(form.amount), mode: form.mode as PaymentMode, remarks: form.remarks || '', date: form.date || '' }]);
    }
    close();
  };

  const exportXLSX = () => {
    const ws = XLSX.utils.json_to_sheet(data.map(c => ({ 'SR No': c.srNo, Name: c.name, 'Amount (₹)': c.amount, Mode: c.mode, Date: c.date, Remarks: c.remarks })));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Collection'); XLSX.writeFile(wb, 'Collection_List_2026.xlsx');
  };

  const FILTERS: ('All' | PaymentMode)[] = ['All', 'Cash', 'Online', 'Both'];

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <PageHeader title="Collection List" subtitle="Amit — Door to Door & Company Collection" emoji="💰"
        actions={<><button className="btn-ghost" onClick={exportXLSX}><Download size={14} />Export</button><button className="btn-primary" onClick={openAdd}><Plus size={14} />Add Entry</button></>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <StatCard label="Total Collected" value={fmt(total)} icon={IndianRupee} variant="gold" />
        <StatCard label="Cash Total" value={fmt(cashTot)} sub={`${filtered.filter(c=>c.mode==='Cash').length} donors`} icon={IndianRupee} variant="indigo" />
        <StatCard label="Online Total" value={fmt(onlineTot)} sub={`${filtered.filter(c=>c.mode==='Online').length} donors`} icon={IndianRupee} variant="emerald" />
      </div>

      {showForm && <EntryForm form={form} setForm={setForm} onSave={handleSave} onCancel={close} isEdit={!!editing} />}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#A5B4FC' }} />
          <input className="form-input" style={{ paddingLeft: 36 }} value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or remark…" />
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '8px 14px', borderRadius: 10, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer', transition: 'all 0.15s',
                background: filter === f ? '#4F46E5' : '#fff', color: filter === f ? '#fff' : '#6366F1',
                boxShadow: filter === f ? '0 4px 12px rgba(79,70,229,0.25)' : '0 0 0 1.5px #E0E7FF' }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>{['#','Name / Business','Amount','Mode','Date','Remarks',''].map(h => <th key={h} className="table-header">{h}</th>)}</tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} className="table-row">
                  <td className="table-cell" style={{ color: '#A5B4FC', fontSize: 12, fontFamily: 'monospace' }}>{c.srNo}</td>
                  <td className="table-cell">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 30, height: 30, borderRadius: 8, background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 900, color: '#6366F1', flexShrink: 0 }}>
                        {c.name.charAt(0).toUpperCase()}
                      </div>
                      <span style={{ fontWeight: 600 }}>{c.name}</span>
                    </div>
                  </td>
                  <td className="table-cell" style={{ fontWeight: 800, color: '#D97706', fontVariantNumeric: 'tabular-nums' }}>{fmt(c.amount)}</td>
                  <td className="table-cell"><ModeBadge mode={c.mode} /></td>
                  <td className="table-cell" style={{ color: '#94A3B8', fontSize: 12 }}>{c.date || '—'}</td>
                  <td className="table-cell" style={{ color: '#94A3B8', fontSize: 12 }}>{c.remarks || '—'}</td>
                  <td className="table-cell">
                    <div style={{ display: 'flex', gap: 4 }}>
                      <button onClick={() => openEdit(c)} style={{ width: 28, height: 28, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F59E0B' }}
                        onMouseOver={e => (e.currentTarget.style.background = '#FEF3C7')} onMouseOut={e => (e.currentTarget.style.background = 'transparent')}><Pencil size={13} /></button>
                      <button onClick={() => { if (confirm('Delete?')) save_(data.filter(x => x.id !== c.id)); }}
                        style={{ width: 28, height: 28, borderRadius: 8, border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#CBD5E1' }}
                        onMouseOver={e => { e.currentTarget.style.background = '#FEF2F2'; (e.currentTarget as HTMLElement).style.color = '#EF4444'; }}
                        onMouseOut={e => { e.currentTarget.style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#CBD5E1'; }}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: '64px 0', color: '#A5B4FC' }}>
                  <div style={{ fontSize: 36, marginBottom: 12 }}>🔍</div>
                  <p style={{ fontWeight: 600 }}>No entries found</p>
                </td></tr>
              )}
            </tbody>
            {filtered.length > 0 && (
              <tfoot>
                <tr style={{ background: 'rgba(238,242,255,0.5)', borderTop: '2px solid #E0E7FF' }}>
                  <td colSpan={2} style={{ padding: '12px 16px', fontSize: 11, fontWeight: 800, color: '#4F46E5', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Grand Total</td>
                  <td style={{ padding: '12px 16px', fontWeight: 900, color: '#D97706', fontVariantNumeric: 'tabular-nums' }}>{fmt(total)}</td>
                  <td colSpan={4} style={{ padding: '12px 16px', fontSize: 12, color: '#94A3B8' }}>{filtered.length} of {data.length} entries</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}
