'use client';
import { useState } from 'react';
import { Banner, save, STORAGE_KEYS } from '../lib/store';
import { Plus, Pencil, Trash2, Search, Download, X } from 'lucide-react';
import * as XLSX from 'xlsx';
import PageHeader from './PageHeader';

const STATUS_STYLE: Record<string, { bg:string; color:string; dot:string }> = {
  Pending:  { bg:'#FEF2F2', color:'#DC2626', dot:'#F87171' },
  Placed:   { bg:'#ECFDF5', color:'#059669', dot:'#34D399' },
  Returned: { bg:'#F8FAFC', color:'#64748B', dot:'#94A3B8' },
};

export default function BannersList({ data, setData }: { data: Banner[]; setData: (d: Banner[]) => void }) {
  const [search, setSearch]       = useState('');
  const [statusFilter, setStatus] = useState('All');
  const [showForm, setShowForm]   = useState(false);
  const [editing, setEditing]     = useState<Banner | null>(null);
  const [form, setForm]           = useState<Partial<Banner>>({ quantity:1, type:'Banner', status:'Pending' });

  const save_ = (u: Banner[]) => { setData(u); save(STORAGE_KEYS.banners, u); };
  const filtered = data.filter(b => (statusFilter==='All'||b.status===statusFilter) && b.name.toLowerCase().includes(search.toLowerCase()));
  const close = () => { setShowForm(false); setEditing(null); setForm({ quantity:1, type:'Banner', status:'Pending' }); };

  const handleSave = () => {
    if (!form.name) return;
    const entry: Banner = { id:editing?.id||Date.now().toString(), srNo:editing?.srNo||data.length+1, name:form.name!, quantity:Number(form.quantity)||1, type:form.type||'Banner', location:form.location||'', status:form.status as Banner['status'] };
    save_(editing ? data.map(b=>b.id===editing.id?entry:b) : [...data, entry]);
    close();
  };

  const cycleStatus = (id: string) => {
    const c: Banner['status'][] = ['Pending','Placed','Returned'];
    save_(data.map(b=>b.id===id ? {...b, status:c[(c.indexOf(b.status)+1)%3]} : b));
  };

  const exportXLSX = () => {
    const ws = XLSX.utils.json_to_sheet(data.map(b=>({'SR No':b.srNo,Name:b.name,Quantity:b.quantity,Type:b.type,Location:b.location,Status:b.status})));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,'Banners'); XLSX.writeFile(wb,'Banners_2025.xlsx');
  };

  const placed  = data.filter(b=>b.status==='Placed').length;
  const pending = data.filter(b=>b.status==='Pending').length;

  return (
    <div className="page-enter" style={{ display:'flex', flexDirection:'column', gap:20 }}>
      <PageHeader title="Banners List 2025" subtitle="Track banner placement & return status" emoji="🚩"
        actions={<><button className="btn-ghost" onClick={exportXLSX}><Download size={14}/>Export</button><button className="btn-primary" onClick={()=>{setEditing(null);setForm({quantity:1,type:'Banner',status:'Pending'});setShowForm(true);}}><Plus size={14}/>Add Banner</button></>} />

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
        {[
          { label:'Total',   value:data.length, sub:`${data.reduce((s,b)=>s+b.quantity,0)} pieces`, bg:'#fff', fg:'#1E1B4B', border:'1.5px solid #E0E7FF' },
          { label:'Placed',  value:placed,  sub:`${data.length?Math.round((placed/data.length)*100):0}%`, bg:'#059669', fg:'#fff', border:'none' },
          { label:'Pending', value:pending, sub:'to be placed', bg:'#FEF2F2', fg:'#DC2626', border:'1.5px solid #FECACA' },
        ].map(s => (
          <div key={s.label} style={{ borderRadius:20, padding:20, background:s.bg, border:s.border }}>
            <p style={{ fontSize:28, fontWeight:900, color:s.fg }}>{s.value}</p>
            <p style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color:s.fg, opacity:0.7, marginTop:4 }}>{s.label}</p>
            <p style={{ fontSize:11, color:s.fg, opacity:0.5, marginTop:2 }}>{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="card" style={{ padding:20 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
          <span style={{ fontWeight:700, color:'#1E1B4B', fontSize:13 }}>Placement Progress</span>
          <span style={{ fontSize:12, color:'#94A3B8', fontVariantNumeric:'tabular-nums' }}>{placed} / {data.length} placed</span>
        </div>
        <div style={{ width:'100%', background:'#EEF2FF', borderRadius:99, height:10, overflow:'hidden' }}>
          <div style={{ height:10, borderRadius:99, background:'#059669', width:`${data.length?(placed/data.length)*100:0}%`, transition:'width 0.6s ease' }} />
        </div>
        <div style={{ display:'flex', gap:16, marginTop:10 }}>
          {Object.entries(STATUS_STYLE).map(([k,v]) => (
            <div key={k} style={{ display:'flex', alignItems:'center', gap:6, fontSize:11, color:'#94A3B8' }}>
              <div style={{ width:8, height:8, borderRadius:'50%', background:v.dot }} />
              {k}: {data.filter(b=>b.status===k).length}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
        <div style={{ position:'relative', flex:1, minWidth:200 }}>
          <Search size={14} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#A5B4FC' }} />
          <input className="form-input" style={{ paddingLeft:36 }} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search banners…" />
        </div>
        <div style={{ display:'flex', gap:4 }}>
          {['All','Pending','Placed','Returned'].map(f => (
            <button key={f} onClick={()=>setStatus(f)} style={{ padding:'8px 14px', borderRadius:10, fontSize:12, fontWeight:700, border:'none', cursor:'pointer',
              background:statusFilter===f?'#4F46E5':'#fff', color:statusFilter===f?'#fff':'#6366F1',
              boxShadow:statusFilter===f?'0 4px 12px rgba(79,70,229,0.25)':'0 0 0 1.5px #E0E7FF' }}>{f}</button>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="card" style={{ border:'1.5px solid #FCD34D', padding:24 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
            <h3 style={{ fontWeight:800, color:'#1E1B4B', fontSize:15 }}>{editing?'Edit Banner':'Add Banner'}</h3>
            <button onClick={close} style={{ width:28,height:28,borderRadius:8,border:'none',background:'#EEF2FF',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#6366F1' }}><X size={14}/></button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div className="form-group" style={{ gridColumn:'1/-1' }}>
              <label className="form-label">Name / Business</label>
              <input className="form-input" value={form.name||''} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Shree Ganesh Auto" />
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-input" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
                <option>Banner</option><option>Flex</option><option>Hoarding</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Quantity</label>
              <input className="form-input" type="number" value={form.quantity} onChange={e=>setForm({...form,quantity:Number(e.target.value)})} />
            </div>
            <div className="form-group">
              <label className="form-label">Location / Placement</label>
              <input className="form-input" value={form.location||''} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Where to place it" />
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input" value={form.status} onChange={e=>setForm({...form,status:e.target.value as Banner['status']})}>
                <option>Pending</option><option>Placed</option><option>Returned</option>
              </select>
            </div>
          </div>
          <div style={{ display:'flex', gap:8, marginTop:20 }}>
            <button className="btn-primary" onClick={handleSave}>{editing?'Update':'Add Banner'}</button>
            <button className="btn-ghost" onClick={close}>Cancel</button>
          </div>
        </div>
      )}

      {/* Card grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px, 1fr))', gap:12 }}>
        {filtered.map(b => {
          const s = STATUS_STYLE[b.status];
          return (
            <div key={b.id} className="card" style={{ padding:16, transition:'box-shadow 0.15s' }}
              onMouseOver={e => (e.currentTarget.style.boxShadow='0 4px 20px rgba(99,102,241,0.12)')}
              onMouseOut={e => (e.currentTarget.style.boxShadow='')}>
              <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:8 }}>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:6 }}>
                    <span style={{ fontSize:11, color:'#A5B4FC', fontFamily:'monospace' }}>{b.srNo}</span>
                    <span style={{ fontSize:10, background:'#EEF2FF', color:'#6366F1', padding:'2px 8px', borderRadius:6, fontWeight:700 }}>{b.type}</span>
                    {b.quantity>1 && <span style={{ fontSize:10, background:'#FEF3C7', color:'#D97706', padding:'2px 8px', borderRadius:6, fontWeight:700 }}>×{b.quantity}</span>}
                  </div>
                  <p style={{ fontWeight:700, color:'#1E1B4B', fontSize:13, lineHeight:1.3 }}>{b.name}</p>
                  {b.location && <p style={{ fontSize:11, color:'#94A3B8', marginTop:4 }}>📍 {b.location}</p>}
                </div>
                <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6, flexShrink:0 }}>
                  <button onClick={()=>cycleStatus(b.id)}
                    style={{ display:'flex', alignItems:'center', gap:6, padding:'4px 10px', borderRadius:8, border:'none', cursor:'pointer', background:s.bg, color:s.color, fontSize:11, fontWeight:700, transition:'opacity 0.15s' }}
                    onMouseOver={e=>(e.currentTarget.style.opacity='0.75')} onMouseOut={e=>(e.currentTarget.style.opacity='1')}>
                    <div style={{ width:6, height:6, borderRadius:'50%', background:s.dot }} />{b.status}
                  </button>
                  <div style={{ display:'flex', gap:2 }}>
                    <button onClick={()=>{setEditing(b);setForm({...b});setShowForm(true);}} style={{ width:24,height:24,borderRadius:6,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#F59E0B' }}><Pencil size={12}/></button>
                    <button onClick={()=>{if(confirm('Delete?'))save_(data.filter(x=>x.id!==b.id));}} style={{ width:24,height:24,borderRadius:6,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#CBD5E1' }}><Trash2 size={12}/></button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length===0 && (
          <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'64px 0', color:'#A5B4FC' }}>
            <div style={{ fontSize:36, marginBottom:12 }}>🚩</div>
            <p style={{ fontWeight:600 }}>No banners found</p>
          </div>
        )}
      </div>
      <p style={{ fontSize:11, color:'#A5B4FC', textAlign:'center' }}>Click the status badge on any card to cycle: Pending → Placed → Returned</p>
    </div>
  );
}
