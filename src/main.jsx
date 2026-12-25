import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Home, Target, Wallet, Bell, Plus, TrendingUp, CalendarDays, Sparkles, Settings, Check, X, PiggyBank, Flame, ChevronRight } from 'lucide-react'
import './style.css'

const money = n => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(n)||0)
const today = () => new Date().toISOString().slice(0,10)
const seed = {
  profile: {name:'Bestie'},
  goals: [{id:1,name:'Dana liburan ✈️',target:6000000,saved:1450000,period:'month',amount:500000,due:'2027-06-30',color:'mint',created:today()}],
  entries: [{id:1,goalId:1,amount:250000,date:today(),note:'Setoran awal'}],
  settings: {reminder:true,reminderTime:'19:00'}
}
function load(){try{return JSON.parse(localStorage.getItem('nabungyuk-data'))||seed}catch{return seed}}
function App(){
 const [data,setData]=useState(load)
 const [tab,setTab]=useState('home')
 const [modal,setModal]=useState(false)
 const [toast,setToast]=useState('')
 const [form,setForm]=useState({name:'Dana impian baru ✨',target:'5000000',amount:'200000',period:'month',due:''})
 const [installPrompt,setInstallPrompt]=useState(null)
 useEffect(()=>{localStorage.setItem('nabungyuk-data',JSON.stringify(data))},[data])
 useEffect(()=>{if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})},[])
 useEffect(()=>{const handler=e=>{e.preventDefault();setInstallPrompt(e)};window.addEventListener('beforeinstallprompt',handler);return()=>window.removeEventListener('beforeinstallprompt',handler)},[])
 const totalSaved=data.goals.reduce((s,g)=>s+g.saved,0)
 const totalTarget=data.goals.reduce((s,g)=>s+g.target,0)
 const active=data.goals[0]
 const pct=g=>Math.min(100,Math.round(g.saved/g.target*100))
 const notify=msg=>{setToast(msg);setTimeout(()=>setToast(''),2600)}
 const addGoal=e=>{e.preventDefault();const g={id:Date.now(),name:form.name,target:+form.target,saved:0,period:form.period,amount:+form.amount,due:form.due,color:['mint','peach','lilac'][data.goals.length%3],created:today()};setData(d=>({...d,goals:[g,...d.goals]}));setModal(false);setForm({name:'',target:'',amount:'',period:'month',due:''});notify('Goal baru berhasil dibuat! 🎉')}
 const deposit=(g,amount)=>{if(!amount||amount<=0)return;setData(d=>({...d,goals:d.goals.map(x=>x.id===g.id?{...x,saved:x.saved+Number(amount)}:x),entries:[{id:Date.now(),goalId:g.id,amount:Number(amount),date:today(),note:'Setoran tabungan'},...d.entries]}));notify('Yeay! Tabungan bertambah 💚')}
 const askReminder=async()=>{if(!('Notification'in window)){notify('Browser belum mendukung notifikasi.');return}const p=await Notification.requestPermission();if(p==='granted'){setData(d=>({...d,settings:{...d.settings,reminder:true}}));new Notification('NabungYuk 💚',{body:'Waktunya sisihkan sedikit untuk masa depanmu!'});notify('Izin notifikasi aktif.')}else notify('Izin notifikasi belum diberikan.')}
 const reminderCheck=()=>{const key='nabungyuk-reminder-'+today();if(data.settings.reminder && !localStorage.getItem(key) && Notification.permission==='granted'){new Notification('NabungYuk 💚',{body:'Sudah waktunya menabung hari ini. Sedikit demi sedikit, lama-lama jadi bukit!'});localStorage.setItem(key,'1')}}
 useEffect(()=>{reminderCheck()},[data.settings.reminder])
 const daysLeft=g=>g.due?Math.max(0,Math.ceil((new Date(g.due)-new Date())/86400000)):null
 const recent=data.entries.slice(0,4)
 return <div className="app">
  <header className="top"><div className="brand"><div className="brand-icon"><PiggyBank size={23}/></div><div><b>NabungYuk</b><small>small savings, big dreams ✨</small></div></div><button className="icon-btn" onClick={()=>setTab('settings')} aria-label="Pengaturan"><Settings size={20}/></button></header>
  <main>
   {tab==='home'&&<><section className="hello"><div><span className="eyebrow">HARI INI, {new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'}).toUpperCase()}</span><h1>Hai, {data.profile.name}!<br/>Siap bikin <em>progress?</em> 🌱</h1><p>Langkah kecil hari ini, bikin kamu bangga nanti.</p></div><div className="sun">☀️</div></section>
    <section className="balance"><div className="balance-top"><span>Total tabunganmu</span><span className="pill"><Sparkles size={13}/> on track</span></div><h2>{money(totalSaved)}</h2><div className="balance-foot"><span>{money(totalTarget)} total target</span><span>{totalTarget?Math.round(totalSaved/totalTarget*100):0}% terkumpul</span></div><div className="bar"><i style={{width:`${totalTarget?Math.min(100,totalSaved/totalTarget*100):0}%`}}/></div><div className="balance-art">🐷</div></section>
    <div className="section-head"><div><span className="eyebrow">YOUR MONEY GOALS</span><h2>Target tabungan</h2></div><button className="text-btn" onClick={()=>setTab('goals')}>Lihat semua <ChevronRight size={16}/></button></div>
    {data.goals.length===0?<div className="empty">Belum ada target. Yuk bikin impian pertamamu! 💫</div>:data.goals.slice(0,2).map(g=><GoalCard key={g.id} g={g} pct={pct(g)} deposit={deposit}/>)}
    <div className="section-head"><div><span className="eyebrow">KEEP THE MOMENTUM</span><h2>Aktivitas terbaru</h2></div></div>
    <div className="activity">{recent.length?recent.map(e=><div className="activity-row" key={e.id}><div className="activity-icon"><TrendingUp size={18}/></div><div className="activity-info"><b>{data.goals.find(g=>g.id===e.goalId)?.name||'Target tabungan'}</b><small>{new Date(e.date).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})}</small></div><strong>+{money(e.amount)}</strong></div>):<p className="muted center">Belum ada aktivitas. Setoran pertamamu akan muncul di sini.</p>}</div>
   </>}
   {tab==='goals'&&<><div className="page-title"><span className="eyebrow">DREAM IT. SAVE IT.</span><h1>Semua target 🎯</h1><p>Setiap rupiah membawamu lebih dekat.</p></div>{data.goals.map(g=><GoalCard key={g.id} g={g} pct={pct(g)} deposit={deposit} large/>)}<button className="primary wide" onClick={()=>setModal(true)}><Plus size={18}/> Buat target baru</button></>}
   {tab==='activity'&&<><div className="page-title"><span className="eyebrow">YOUR JOURNEY</span><h1>Riwayat setoran 📒</h1><p>Semua progress kecil yang patut dirayakan.</p></div><div className="activity">{data.entries.length?data.entries.map(e=><div className="activity-row" key={e.id}><div className="activity-icon"><TrendingUp size={18}/></div><div className="activity-info"><b>{data.goals.find(g=>g.id===e.goalId)?.name||'Target tabungan'}</b><small>{new Date(e.date).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</small></div><strong>+{money(e.amount)}</strong></div>):<p className="muted center">Belum ada setoran.</p>}</div></>}
   {tab==='settings'&&<><div className="page-title"><span className="eyebrow">MAKE IT A HABIT</span><h1>Pengaturan ⚙️</h1><p>Atur pengingat dan preferensimu.</p></div><div className="setting-card"><div className="setting-line"><div className="setting-icon"><Bell/></div><div className="setting-copy"><b>Pengingat menabung</b><small>Aktifkan notifikasi pengingat</small></div><button className={`switch ${data.settings.reminder?'on':''}`} onClick={()=>data.settings.reminder?setData(d=>({...d,settings:{...d.settings,reminder:false}})):askReminder()}><i/></button></div><div className="setting-line"><div className="setting-icon"><CalendarDays/></div><div className="setting-copy"><b>Waktu pengingat</b><small>Notifikasi saat aplikasi dibuka</small></div><input type="time" value={data.settings.reminderTime} onChange={e=>setData(d=>({...d,settings:{...d.settings,reminderTime:e.target.value}}))}/></div></div><div className="setting-card"><b>Data aplikasi</b><p className="muted">Data disimpan di perangkat ini. Ekspor atau reset bisa ditambahkan pada pengembangan berikutnya.</p><button className="outline wide" onClick={()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='nabungyuk-backup.json';a.click();URL.revokeObjectURL(a.href)}}>Download backup data</button></div>{installPrompt&&<button className="primary wide" onClick={async()=>{installPrompt.prompt();await installPrompt.userChoice;setInstallPrompt(null)}}>Install aplikasi</button>}</>}
  </main>
  <nav className="bottom-nav">{[[Home,'home','Home'],[Target,'goals','Target'],[Wallet,'activity','Aktivitas'],[Settings,'settings','Setting']].map(([Icon,id,label])=><button key={id} className={tab===id?'active':''} onClick={()=>setTab(id)}><Icon size={20}/><small>{label}</small></button>)}</nav>
  {modal&&<div className="overlay" onClick={()=>setModal(false)}><form className="modal" onSubmit={addGoal} onClick={e=>e.stopPropagation()}><div className="modal-head"><div><span className="eyebrow">NEW DREAM ✨</span><h2>Bikin target baru</h2></div><button type="button" className="icon-btn" onClick={()=>setModal(false)}><X/></button></div><label>Nama target<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Misal: Dana darurat"/></label><label>Target tabungan (Rp)<input required type="number" min="1000" value={form.target} onChange={e=>setForm({...form,target:e.target.value})}/></label><label>Rencana menabung<input required type="number" min="1000" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/></label><label>Frekuensi<select value={form.period} onChange={e=>setForm({...form,period:e.target.value})}><option value="day">Per hari</option><option value="week">Per minggu</option><option value="month">Per bulan</option></select></label><label>Tanggal target (opsional)<input type="date" value={form.due} onChange={e=>setForm({...form,due:e.target.value})}/></label><button className="primary wide" type="submit">Simpan target <Sparkles size={17}/></button></form></div>}
  {toast&&<div className="toast"><Check size={17}/>{toast}</div>}
 </div>
}
function GoalCard({g,pct,deposit,large=false}){
 const [amount,setAmount]=useState(g.amount||100000)
 const [show,setShow]=useState(false)
 return <div className={`goal-card ${g.color} ${large?'large':''}`}><div className="goal-head"><div className="goal-emoji">{g.name.includes('liburan')?'✈️':g.name.includes('rumah')?'🏡':'🌈'}</div><div className="goal-title"><b>{g.name}</b><small>{g.period==='day'?'Harian':g.period==='week'?'Mingguan':'Bulanan'} · {money(g.amount)}</small></div><span className="percent">{pct}%</span></div><div className="goal-amount"><strong>{money(g.saved)}</strong><span>dari {money(g.target)}</span></div><div className="bar"><i style={{width:`${pct}%`}}/></div><div className="goal-bottom"><span>{money(Math.max(0,g.target-g.saved))} lagi untuk goal! 🎉</span>{g.due&&<span>{Math.max(0,Math.ceil((new Date(g.due)-new Date())/86400000))} hari lagi</span>}</div><button className="save-btn" onClick={()=>setShow(!show)}><Plus size={16}/> Tambah tabungan</button>{show&&<div className="deposit"><input type="number" min="1000" value={amount} onChange={e=>setAmount(e.target.value)}/><button onClick={()=>{deposit(g,amount);setShow(false)}}>Setor</button></div>}</div>
}
createRoot(document.getElementById('root')).render(<App/>)
