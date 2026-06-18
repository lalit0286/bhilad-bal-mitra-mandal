'use client';
import { useState } from 'react';
import { Task, save, STORAGE_KEYS } from '../lib/store';
import { Plus, Pencil, Trash2, Search, Download, X, Circle, Clock, CheckCircle2, LayoutGrid, List } from 'lucide-react';
import * as XLSX from 'xlsx';
import PageHeader from './PageHeader';

const STATUS_CFG = {
  Pending:      { bg:'#EEF2FF', color:'#6366F1', dot:'#818CF8', Icon: Circle },
  'In Progress':{ bg:'#FEF3C7', color:'#D97706', dot:'#F59E0B', Icon: Clock },
  Done:         { bg:'#ECFDF5', color:'#059669', dot:'#34D399', Icon: CheckCircle2 },
};

export default function TasksTeams({ data, setData }: { data: Task[]; setData: (d: Task[]) => void }) {
  const [search, setSearch]   = useState('');
  const [filter, setFilter]   = useState('All');
  const [showForm, setShowForm]= useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [form, setForm]       = useState<Partial<Task>>({ status:'Pending' });
  const [view, setView]       = useState<'cards'|'table'>('cards');

  const save_ = (u: Task[]) => { setData(u); save(STORAGE_KEYS.tasks, u); };
  const filtered = data.filter(t => (filter==='All'||t.status===filter) && (t.task.toLowerCase().includes(search.toLowerCase())||t.teamMembers.toLowerCase().includes(search.toLowerCase())));
  const close = () => { setShowForm(false); setEditing(null); setForm({status:'Pending'}); };

  const handleSave = () => {
    if (!form.task) return;
    const entry: Task = { id:editing?.id||Date.now().toString(), srNo:editing?.srNo||data.length+1, task:form.task!, teamMembers:form.teamMembers||'', date:form.date||'', status:form.status as Task['status'], remarks:form.remarks||'' };
    save_(editing ? data.map(t=>t.id===editing.id?entry:t) : [...data, entry]);
    close();
  };

  const cycleStatus = (id: string) => {
    const c: Task['status'][] = ['Pending','In Progress','Done'];
    save_(data.map(t=>t.id===id ? {...t,status:c[(c.indexOf(t.status)+1)%3]} : t));
  };

  const exportXLSX = () => {
    const ws = XLSX.utils.json_to_sheet(data.map(t=>({'SR No':t.srNo,Task:t.task,'Team Members':t.teamMembers,Date:t.date,Status:t.status,Remarks:t.remarks})));
    const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb,ws,'Tasks'); XLSX.writeFile(wb,'Tasks_2026.xlsx');
  };

  const done=data.filter(t=>t.status==='Done').length, inProg=data.filter(t=>t.status==='In Progress').length, pend=data.filter(t=>t.status==='Pending').length;

  return (
    <div className="page-enter" style={{ display:'flex', flexDirection:'column', gap:20 }}>
      <PageHeader title="Tasks & Teams" subtitle="Assign team members and track event tasks" emoji="✅"
        actions={<><button className="btn-ghost" onClick={exportXLSX}><Download size={14}/>Export</button><button className="btn-primary" onClick={()=>{setEditing(null);setForm({status:'Pending'});setShowForm(true);}}><Plus size={14}/>Add Task</button></>} />

      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:16 }}>
        {[
          { label:'Done',        value:done,   bg:'#059669', fg:'#fff' },
          { label:'In Progress', value:inProg, bg:'#FEF3C7', fg:'#D97706' },
          { label:'Pending',     value:pend,   bg:'#fff',    fg:'#1E1B4B', border:'1.5px solid #E0E7FF' },
        ].map(s => (
          <div key={s.label} style={{ borderRadius:20, padding:20, background:s.bg, border:(s as {border?:string}).border||'none' }}>
            <p style={{ fontSize:28, fontWeight:900, color:s.fg }}>{s.value}</p>
            <p style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color:s.fg, opacity:0.7, marginTop:4 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="card" style={{ padding:20 }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
          <span style={{ fontWeight:700, color:'#1E1B4B', fontSize:13 }}>Overall Progress</span>
          <span style={{ fontSize:12, color:'#94A3B8' }}>{done}/{data.length} tasks done</span>
        </div>
        <div style={{ width:'100%', background:'#EEF2FF', borderRadius:99, height:10, overflow:'hidden', display:'flex' }}>
          <div style={{ height:10, background:'#059669', width:`${data.length?(done/data.length)*100:0}%`, transition:'width 0.6s' }} />
          <div style={{ height:10, background:'#F59E0B', width:`${data.length?(inProg/data.length)*100:0}%`, transition:'width 0.6s' }} />
        </div>
        <div style={{ display:'flex', gap:16, marginTop:10 }}>
          {[['#059669','Done'],['#F59E0B','In Progress'],['#A5B4FC','Pending']].map(([c,l]) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:6, fontSize:11, color:'#94A3B8' }}>
              <div style={{ width:8, height:8, borderRadius:'50%', background:c }} />{l}
            </div>
          ))}
        </div>
      </div>

      {/* Filters + view toggle */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ position:'relative', flex:1, minWidth:200 }}>
          <Search size={14} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#A5B4FC' }} />
          <input className="form-input" style={{ paddingLeft:36 }} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search tasks or team members…" />
        </div>
        <div style={{ display:'flex', gap:4 }}>
          {['All','Pending','In Progress','Done'].map(f => (
            <button key={f} onClick={()=>setFilter(f)} style={{ padding:'8px 12px', borderRadius:10, fontSize:11, fontWeight:700, border:'none', cursor:'pointer', whiteSpace:'nowrap',
              background:filter===f?'#4F46E5':'#fff', color:filter===f?'#fff':'#6366F1',
              boxShadow:filter===f?'0 4px 12px rgba(79,70,229,0.25)':'0 0 0 1.5px #E0E7FF' }}>{f}</button>
          ))}
        </div>
        <div style={{ display:'flex', border:'1.5px solid #E0E7FF', borderRadius:10, overflow:'hidden', background:'#fff' }}>
          {([['cards', LayoutGrid],['table', List]] as const).map(([id, Icon]) => (
            <button key={id} onClick={()=>setView(id)} style={{ padding:'8px 12px', border:'none', cursor:'pointer', background:view===id?'#4F46E5':'transparent', color:view===id?'#fff':'#6366F1', display:'flex', alignItems:'center' }}>
              <Icon size={14}/>
            </button>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="card" style={{ border:'1.5px solid #FCD34D', padding:24 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
            <h3 style={{ fontWeight:800, color:'#1E1B4B', fontSize:15 }}>{editing?'Edit Task':'Add New Task'}</h3>
            <button onClick={close} style={{ width:28,height:28,borderRadius:8,border:'none',background:'#EEF2FF',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#6366F1' }}><X size={14}/></button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <div className="form-group" style={{ gridColumn:'1/-1' }}>
              <label className="form-label">Task / Activity</label>
              <input className="form-input" value={form.task||''} onChange={e=>setForm({...form,task:e.target.value})} placeholder="Describe the task…" />
            </div>
            <div className="form-group">
              <label className="form-label">Team Members</label>
              <input className="form-input" value={form.teamMembers||''} onChange={e=>setForm({...form,teamMembers:e.target.value})} placeholder="Names, comma separated" />
            </div>
            <div className="form-group">
              <label className="form-label">Date / Schedule</label>
              <input className="form-input" type="date" value={form.date||''} onChange={e=>setForm({...form,date:e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-input" value={form.status} onChange={e=>setForm({...form,status:e.target.value as Task['status']})}>
                <option>Pending</option><option>In Progress</option><option>Done</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Remarks</label>
              <input className="form-input" value={form.remarks||''} onChange={e=>setForm({...form,remarks:e.target.value})} placeholder="Optional" />
            </div>
          </div>
          <div style={{ display:'flex', gap:8, marginTop:20 }}>
            <button className="btn-primary" onClick={handleSave}>{editing?'Update Task':'Add Task'}</button>
            <button className="btn-ghost" onClick={close}>Cancel</button>
          </div>
        </div>
      )}

      {view==='cards' ? (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px,1fr))', gap:12 }}>
          {filtered.map(t => {
            const { bg, color, dot, Icon } = STATUS_CFG[t.status];
            return (
              <div key={t.id} className="card" style={{ padding:16 }}
                onMouseOver={e=>(e.currentTarget.style.boxShadow='0 4px 20px rgba(99,102,241,0.1)')}
                onMouseOut={e=>(e.currentTarget.style.boxShadow='')}>
                <div style={{ display:'flex', gap:12, alignItems:'flex-start' }}>
                  <span style={{ fontSize:11, color:'#A5B4FC', fontFamily:'monospace', marginTop:2, width:20, flexShrink:0 }}>{t.srNo}</span>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontWeight:700, color:'#1E1B4B', fontSize:13, lineHeight:1.4 }}>{t.task}</p>
                    {t.teamMembers && <p style={{ fontSize:11, color:'#6366F1', marginTop:6, display:'flex', alignItems:'center', gap:4 }}>👥 {t.teamMembers}</p>}
                    {t.date && <p style={{ fontSize:11, color:'#94A3B8', marginTop:3, display:'flex', alignItems:'center', gap:4 }}>📅 {t.date}</p>}
                    {t.remarks && <p style={{ fontSize:11, color:'#94A3B8', marginTop:3, fontStyle:'italic' }}>{t.remarks}</p>}
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6, flexShrink:0 }}>
                    <button onClick={()=>cycleStatus(t.id)}
                      style={{ display:'flex', alignItems:'center', gap:5, padding:'4px 10px', borderRadius:8, border:'none', cursor:'pointer', background:bg, color, fontSize:11, fontWeight:700 }}>
                      <Icon size={11}/>{t.status}
                    </button>
                    <div style={{ display:'flex', gap:2 }}>
                      <button onClick={()=>{setEditing(t);setForm({...t});setShowForm(true);}} style={{ width:24,height:24,borderRadius:6,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#F59E0B' }}><Pencil size={12}/></button>
                      <button onClick={()=>{if(confirm('Delete?'))save_(data.filter(x=>x.id!==t.id));}} style={{ width:24,height:24,borderRadius:6,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#CBD5E1' }}><Trash2 size={12}/></button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {filtered.length===0 && <div style={{ gridColumn:'1/-1', textAlign:'center', padding:'64px 0', color:'#A5B4FC' }}><div style={{fontSize:36,marginBottom:12}}>📋</div><p style={{fontWeight:600}}>No tasks found</p></div>}
        </div>
      ) : (
        <div className="card" style={{ overflow:'hidden' }}>
          <div style={{ overflowX:'auto' }}>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead><tr>{['#','Task','Team Members','Date','Status','Remarks',''].map(h=><th key={h} className="table-header">{h}</th>)}</tr></thead>
              <tbody>
                {filtered.map(t => {
                  const { bg, color, Icon } = STATUS_CFG[t.status];
                  return (
                    <tr key={t.id} className="table-row">
                      <td className="table-cell" style={{ color:'#A5B4FC',fontSize:12,fontFamily:'monospace' }}>{t.srNo}</td>
                      <td className="table-cell" style={{ fontWeight:600, maxWidth:280 }}>{t.task}</td>
                      <td className="table-cell" style={{ color:'#6366F1',fontSize:12 }}>{t.teamMembers||'—'}</td>
                      <td className="table-cell" style={{ color:'#94A3B8',fontSize:12,whiteSpace:'nowrap' }}>{t.date||'—'}</td>
                      <td className="table-cell">
                        <button onClick={()=>cycleStatus(t.id)} style={{ display:'flex',alignItems:'center',gap:5,padding:'4px 10px',borderRadius:8,border:'none',cursor:'pointer',background:bg,color,fontSize:11,fontWeight:700 }}>
                          <Icon size={11}/>{t.status}
                        </button>
                      </td>
                      <td className="table-cell" style={{ color:'#94A3B8',fontSize:12 }}>{t.remarks||'—'}</td>
                      <td className="table-cell">
                        <div style={{ display:'flex', gap:4 }}>
                          <button onClick={()=>{setEditing(t);setForm({...t});setShowForm(true);}} style={{ width:28,height:28,borderRadius:8,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#F59E0B' }}><Pencil size={13}/></button>
                          <button onClick={()=>{if(confirm('Delete?'))save_(data.filter(x=>x.id!==t.id));}} style={{ width:28,height:28,borderRadius:8,border:'none',background:'transparent',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:'#CBD5E1' }}><Trash2 size={13}/></button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length===0 && <tr><td colSpan={7} style={{ textAlign:'center',padding:'64px 0',color:'#A5B4FC' }}><div style={{fontSize:36,marginBottom:12}}>📋</div><p style={{fontWeight:600}}>No tasks found</p></td></tr>}
              </tbody>
            </table>
          </div>
          <div style={{ padding:'10px 16px', background:'rgba(238,242,255,0.4)', borderTop:'1px solid #E0E7FF', fontSize:11, color:'#94A3B8' }}>
            Click status badge to cycle: Pending → In Progress → Done
          </div>
        </div>
      )}
    </div>
  );
}
