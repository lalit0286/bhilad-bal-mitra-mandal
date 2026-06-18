'use client';
import { useState } from 'react';
import { DailyCollection, save, STORAGE_KEYS } from '../lib/store';
import { Plus, Trash2, Pencil, Download, X } from 'lucide-react';
import * as XLSX from 'xlsx';
import PageHeader from './PageHeader';

const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export default function DailyCollectionPage({ data, setData }: { data: DailyCollection[]; setData: (d: DailyCollection[]) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing]   = useState<DailyCollection | null>(null);
  const [form, setForm]         = useState<Partial<DailyCollection>>({ date: new Date().toISOString().split('T')[0], cash: 0, online: 0 });

  const save_     = (u: DailyCollection[]) => { setData(u); save(STORAGE_KEYS.daily, u); };
  const totalCash = data.reduce((s, d) => s + d.cash, 0);
  const totalOnl  = data.reduce((s, d) => s + d.online, 0);
  const close     = () => { setShowForm(false); setEditing(null); setForm({ date: new Date().toISOString().split('T')[0], cash: 0, online: 0 }); };

  const handleSave = () => {
    const entry: DailyCollection = { id: editing?.id || Date.now().toString(), date: form.date!, cash: Number(form.cash)||0, online: Number(form.online)||0, remarks: form.remarks||'' };
    save_(editing ? data.map(d => d.id === editing.id ? entry : d) : [...data, entry]);
    close();
  };

  const exportXLSX = () => {
    const ws = XLSX.utils.json_to_sheet(data.map((d,i) => ({ 'SR No': i+1, Date: d.date, 'Cash (₹)': d.cash, 'Online (₹)': d.online, 'Total (₹)': d.cash+d.online, Remarks: d.remarks })));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'Daily'); XLSX.writeFile(wb, 'Daily_Collection_2026.xlsx');
  };

  const STATS = [
    { label: 'Cash Total',   value: fmt(totalCash),           bg: '#F59E0B', textColor: '#fff',     icon: '💵' },
    { label: 'Online Total', value: fmt(totalOnl),            bg: '#EEF2FF', textColor: '#4338CA',  icon: '📱' },
    { label: 'Grand Total',  value: fmt(totalCash + totalOnl),bg: '#1E1B4B', textColor: '#fff',     icon: '🏦' },
  ];

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <PageHeader title="Daily Collection Sheet" subtitle="Day-wise cash & online tracking" emoji="📅"
        actions={<><button className="btn-ghost" onClick={exportXLSX}><Download size={14} />Export</button><button className="btn-primary" onClick={() => { setEditing(null); setForm({ date: new Date().toISOString().split('T')[0], cash:0, online:0 }); setShowForm(true); }}><Plus size={14} />Add Day</button></>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
        {STATS.map(s => (
          <div key={s.label} style={{ borderRadius: 20, padding: '20px', background: s.bg }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
            <p style={{ fontSize: 22, fontWeight: 900, color: s.textColor, fontVariantNumeric: 'tabular-nums' }}>{s.value}</p>
            <p style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: s.textColor, opacity: 0.7, marginTop: 4 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="card" style={{ border: '1.5px solid #FCD34D', padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
            <h3 style={{ fontWeight: 800, color: '#1E1B4B', fontSize: 15 }}>{editing ? 'Edit Entry' : 'Add Daily Entry'}</h3>
            <button onClick={close} style={{ width:28,height:28,borderRadius:8,border:'none',background:'#EEF2FF',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#6366F1' }}><X size={14}/></button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div className="form-group">
              <label className="form-label">Date</label>
              <input className="form-input" type="date" value={form.date} onChange={e => setForm({...form, date:e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Cash (₹)</label>
              <input className="form-input" type="number" value={form.cash||''} onChange={e => setForm({...form, cash:Number(e.target.value)})} placeholder="0" />
            </div>
            <div className="form-group">
              <label className="form-label">Online (₹)</label>
              <input className="form-input" type="number" value={form.online||''} onChange={e => setForm({...form, online:Number(e.target.value)})} placeholder="0" />
            </div>
            <div className="form-group">
              <label className="form-label">Remarks</label>
              <input className="form-input" value={form.remarks||''} onChange={e => setForm({...form, remarks:e.target.value})} placeholder="Optional" />
            </div>
            <div style={{ gridColumn:'1/-1', background:'#F8F7FF', borderRadius:12, padding:'12px 16px', border:'1.5px solid #E0E7FF' }}>
              <p style={{ fontSize:11, fontWeight:700, color:'#6366F1', textTransform:'uppercase', letterSpacing:'0.08em' }}>Day Total</p>
              <p style={{ fontSize:22, fontWeight:900, color:'#D97706', fontVariantNumeric:'tabular-nums', marginTop:4 }}>{fmt((Number(form.cash)||0)+(Number(form.online)||0))}</p>
            </div>
          </div>
          <div style={{ display:'flex', gap:8, marginTop:20 }}>
            <button className="btn-primary" onClick={handleSave}>{editing ? 'Update' : 'Add Day'}</button>
            <button className="btn-ghost" onClick={close}>Cancel</button>
          </div>
        </div>
      )}

      <div className="card" style={{ overflow:'hidden' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr>{['#','Date','Cash','Online','Total','Remarks',''].map(h => <th key={h} className="table-header">{h}</th>)}</tr>
            </thead>
            <tbody>
              {data.length===0 && (
                <tr><td colSpan={7} style={{ textAlign:'center', padding:'64px 0', color:'#A5B4FC' }}>
                  <div style={{ fontSize:36, marginBottom:12 }}>📋</div>
                  <p style={{ fontWeight:600 }}>No daily entries yet</p>
                  <p style={{ fontSize:13, marginTop:4 }}>Add your first day&apos;s collection above</p>
                </td></tr>
              )}
              {data.map((d,i) => (
                <tr key={d.id} className="table-row">
                  <td className="table-cell" style={{ color:'#A5B4FC',fontSize:12,fontFamily:'monospace' }}>{i+1}</td>
                  <td className="table-cell" style={{ fontWeight:600 }}>{d.date}</td>
                  <td className="table-cell" style={{ fontWeight:700, color:'#D97706', fontVariantNumeric:'tabular-nums' }}>{fmt(d.cash)}</td>
                  <td className="table-cell" style={{ fontWeight:700, color:'#4338CA', fontVariantNumeric:'tabular-nums' }}>{fmt(d.online)}</td>
                  <td className="table-cell" style={{ fontWeight:900, color:'#1E1B4B', fontVariantNumeric:'tabular-nums' }}>{fmt(d.cash+d.online)}</td>
                  <td className="table-cell" style={{ color:'#94A3B8', fontSize:12 }}>{d.remarks||'—'}</td>
                  <td className="table-cell">
                    <div style={{ display:'flex', gap:4 }}>
                      <button onClick={() => { setEditing(d); setForm({...d}); setShowForm(true); }}
                        style={{ width:28,height:28,borderRadius:8,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#F59E0B' }}><Pencil size={13}/></button>
                      <button onClick={() => { if(confirm('Delete?')) save_(data.filter(x=>x.id!==d.id)); }}
                        style={{ width:28,height:28,borderRadius:8,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#CBD5E1' }}><Trash2 size={13}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            {data.length>0 && (
              <tfoot>
                <tr style={{ background:'rgba(238,242,255,0.5)', borderTop:'2px solid #E0E7FF' }}>
                  <td colSpan={2} style={{ padding:'12px 16px', fontSize:11, fontWeight:800, color:'#4F46E5', textTransform:'uppercase', letterSpacing:'0.1em' }}>Total</td>
                  <td style={{ padding:'12px 16px', fontWeight:900, color:'#D97706', fontVariantNumeric:'tabular-nums' }}>{fmt(totalCash)}</td>
                  <td style={{ padding:'12px 16px', fontWeight:900, color:'#4338CA', fontVariantNumeric:'tabular-nums' }}>{fmt(totalOnl)}</td>
                  <td style={{ padding:'12px 16px', fontWeight:900, color:'#1E1B4B', fontVariantNumeric:'tabular-nums' }}>{fmt(totalCash+totalOnl)}</td>
                  <td colSpan={2}/>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}
