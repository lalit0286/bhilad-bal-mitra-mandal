'use client';
import { useState } from 'react';
import { MahaprasadDonor, PaymentMode, save, STORAGE_KEYS } from '../lib/store';
import { Plus, Pencil, Trash2, Search, Download, X } from 'lucide-react';
import * as XLSX from 'xlsx';
import PageHeader from './PageHeader';

export default function MahaprasadDonors({ data, setData }: { data: MahaprasadDonor[]; setData: (d: MahaprasadDonor[]) => void }) {
  const [search, setSearch]   = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing]  = useState<MahaprasadDonor | null>(null);
  const [form, setForm]        = useState<Partial<MahaprasadDonor>>({ modeOfPayment: 'Cash' });

  const save_ = (u: MahaprasadDonor[]) => { setData(u); save(STORAGE_KEYS.mahaprasad, u); };
  const filtered = data.filter(d => d.name.toLowerCase().includes(search.toLowerCase()) || d.item.toLowerCase().includes(search.toLowerCase()));
  const close = () => { setShowForm(false); setEditing(null); setForm({ modeOfPayment:'Cash' }); };

  const handleSave = () => {
    if (!form.name || !form.item) return;
    const entry: MahaprasadDonor = { id: editing?.id||Date.now().toString(), srNo: editing?.srNo||data.length+1, name:form.name!, item:form.item!, quantity:form.quantity||'', modeOfPayment:form.modeOfPayment as PaymentMode, remarks:form.remarks||'' };
    save_(editing ? data.map(d => d.id===editing.id ? entry : d) : [...data, entry]);
    close();
  };

  const exportXLSX = () => {
    const ws = XLSX.utils.json_to_sheet(data.map(d => ({ 'SR No':d.srNo, Name:d.name, Item:d.item, Quantity:d.quantity, 'Mode of Payment':d.modeOfPayment, Remarks:d.remarks })));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws,'Mahaprasad'); XLSX.writeFile(wb,'Mahaprasad_Donors_2026.xlsx');
  };

  const STATS = [
    { label:'Total Donors', value: data.length, icon:'🙏', bg:'#F59E0B', fg:'#fff' },
    { label:'Unique Items', value: new Set(data.map(d=>d.item)).size, icon:'🥘', bg:'#EEF2FF', fg:'#4338CA' },
    { label:'Cash Donors',  value: data.filter(d=>d.modeOfPayment==='Cash').length, icon:'💵', bg:'#fff', fg:'#1E1B4B' },
  ];

  return (
    <div className="page-enter" style={{ display:'flex', flexDirection:'column', gap:20 }}>
      <PageHeader title="Mahaprasad Donors" subtitle="Track items & contributions" emoji="🍱"
        actions={<><button className="btn-ghost" onClick={exportXLSX}><Download size={14}/>Export</button><button className="btn-primary" onClick={() => { setEditing(null); setForm({modeOfPayment:'Cash'}); setShowForm(true); }}><Plus size={14}/>Add Donor</button></>} />

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
        {STATS.map(s => (
          <div key={s.label} style={{ borderRadius:20, padding:20, background:s.bg, border: s.bg==='#fff' ? '1.5px solid #E0E7FF' : 'none' }}>
            <div style={{ fontSize:24, marginBottom:8 }}>{s.icon}</div>
            <p style={{ fontSize:28, fontWeight:900, color:s.fg }}>{s.value}</p>
            <p style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color:s.fg, opacity:0.7, marginTop:4 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="card" style={{ border:'1.5px solid #FCD34D', padding:24 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
            <h3 style={{ fontWeight:800, color:'#1E1B4B', fontSize:15 }}>{editing ? 'Edit Donor' : 'Add Mahaprasad Donor'}</h3>
            <button onClick={close} style={{ width:28,height:28,borderRadius:8,border:'none',background:'#EEF2FF',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#6366F1' }}><X size={14}/></button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div className="form-group" style={{ gridColumn:'1/-1' }}>
              <label className="form-label">Donor Name</label>
              <input className="form-input" value={form.name||''} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name or business" />
            </div>
            <div className="form-group">
              <label className="form-label">Item</label>
              <input className="form-input" value={form.item||''} onChange={e=>setForm({...form,item:e.target.value})} placeholder="e.g. Rice, Oil, Sugar" />
            </div>
            <div className="form-group">
              <label className="form-label">Quantity</label>
              <input className="form-input" value={form.quantity||''} onChange={e=>setForm({...form,quantity:e.target.value})} placeholder="e.g. 10 kg, 5 L" />
            </div>
            <div className="form-group">
              <label className="form-label">Mode of Payment</label>
              <select className="form-input" value={form.modeOfPayment} onChange={e=>setForm({...form,modeOfPayment:e.target.value as PaymentMode})}>
                <option>Cash</option><option>Online</option><option>Both</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Remarks</label>
              <input className="form-input" value={form.remarks||''} onChange={e=>setForm({...form,remarks:e.target.value})} placeholder="Optional" />
            </div>
          </div>
          <div style={{ display:'flex', gap:8, marginTop:20 }}>
            <button className="btn-primary" onClick={handleSave}>{editing ? 'Update' : 'Add Donor'}</button>
            <button className="btn-ghost" onClick={close}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ position:'relative' }}>
        <Search size={14} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#A5B4FC' }} />
        <input className="form-input" style={{ paddingLeft:36 }} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or item…" />
      </div>

      <div className="card" style={{ overflow:'hidden' }}>
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead><tr>{['#','Name','Item','Quantity','Mode','Remarks',''].map(h=><th key={h} className="table-header">{h}</th>)}</tr></thead>
            <tbody>
              {filtered.length===0 && <tr><td colSpan={7} style={{ textAlign:'center', padding:'64px 0', color:'#A5B4FC' }}><div style={{fontSize:36,marginBottom:12}}>🍛</div><p style={{fontWeight:600}}>No donors yet</p></td></tr>}
              {filtered.map(d => (
                <tr key={d.id} className="table-row">
                  <td className="table-cell" style={{ color:'#A5B4FC',fontSize:12,fontFamily:'monospace' }}>{d.srNo}</td>
                  <td className="table-cell">
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ width:30,height:30,borderRadius:8,background:'#FEF3C7',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,fontWeight:900,color:'#D97706',flexShrink:0 }}>{d.name.charAt(0).toUpperCase()}</div>
                      <span style={{ fontWeight:600 }}>{d.name}</span>
                    </div>
                  </td>
                  <td className="table-cell"><span style={{ background:'#FEF3C7', color:'#92400E', border:'1px solid #FDE68A', borderRadius:8, padding:'2px 10px', fontSize:12, fontWeight:700 }}>🥘 {d.item}</span></td>
                  <td className="table-cell" style={{ fontWeight:600 }}>{d.quantity||'—'}</td>
                  <td className="table-cell"><span className={`badge ${d.modeOfPayment==='Cash'?'badge-cash':d.modeOfPayment==='Online'?'badge-online':'badge-both'}`}>{d.modeOfPayment}</span></td>
                  <td className="table-cell" style={{ color:'#94A3B8',fontSize:12 }}>{d.remarks||'—'}</td>
                  <td className="table-cell">
                    <div style={{ display:'flex', gap:4 }}>
                      <button onClick={()=>{setEditing(d);setForm({...d});setShowForm(true);}} style={{ width:28,height:28,borderRadius:8,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#F59E0B' }}><Pencil size={13}/></button>
                      <button onClick={()=>{if(confirm('Delete?'))save_(data.filter(x=>x.id!==d.id));}} style={{ width:28,height:28,borderRadius:8,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#CBD5E1' }}><Trash2 size={13}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot><tr style={{ background:'rgba(238,242,255,0.4)', borderTop:'1px solid #E0E7FF' }}><td colSpan={7} style={{ padding:'10px 16px', fontSize:12, color:'#94A3B8' }}>{filtered.length} of {data.length} donors</td></tr></tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
