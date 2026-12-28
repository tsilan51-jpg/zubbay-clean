import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

export const Route = createFileRoute('/auth')({ component: AuthPage, head: () => ({ meta: [{ title: 'Giriş Yap | ZubBay' }] }) });
function AuthPage() {
  const [mode,setMode] = useState<'login'|'register'>('login');
  const [email,setEmail] = useState(''); const [password,setPassword] = useState('');
  const [username,setUsername] = useState(''); const [name,setName] = useState('');
  const [show,setShow] = useState(false); const [error,setError] = useState('');
  const [sent,setSent] = useState(false); const [busy,setBusy] = useState(false); const navigate = useNavigate();
  async function submit(e:React.FormEvent) { e.preventDefault(); setBusy(true); setError(''); try {
    if(mode==='login') { const {error}=await supabase.auth.signInWithPassword({email,password}); if(error) throw error; await navigate({to:'/'}); }
    else { if(!/^[a-z0-9_]{3,24}$/.test(username)) throw new Error('Kullanıcı adı 3–24 küçük harf, rakam veya alt çizgi olmalı.'); const {error}=await supabase.auth.signUp({email,password,options:{data:{username,display_name:name}}}); if(error) throw error; setSent(true); }
  } catch(err) { setError(err instanceof Error?err.message:'İşlem tamamlanamadı.'); } finally {setBusy(false);} }
  return <main className="zb-auth"><div className="zb-auth-card"><Link to="/" className="zb-auth-back"><ArrowLeft size={16}/> Akışa dön</Link><div className="zb-auth-brand"><span className="zb-logo">Z</span><span className="zb-word">Zub<span>Bay</span></span></div>{sent?<><h1>E-postanı kontrol et</h1><p>Hesabını doğrulamak için e-postana bir bağlantı gönderdik.</p><button className="zb-primary" onClick={()=>{setSent(false);setMode('login')}}>Giriş ekranına dön</button></>:<><h1>{mode==='login'?'Tekrar hoş geldin':'ZubBay’e katıl'}</h1><p>İlgi alanlarını keşfet. Dünyayla bağ kur.</p><div className="zb-auth-tabs"><button className={mode==='login'?'active':''} onClick={()=>setMode('login')}>Giriş yap</button><button className={mode==='register'?'active':''} onClick={()=>setMode('register')}>Kayıt ol</button></div><form onSubmit={submit}>{mode==='register'&&<><label>Ad soyad<input required value={name} onChange={e=>setName(e.target.value)} maxLength={80}/></label><label>Kullanıcı adı<input required value={username} onChange={e=>setUsername(e.target.value.toLowerCase())} maxLength={24}/></label></>}<label>E-posta<input type="email" required value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label><label>Şifre<div className="zb-password"><input type={show?'text':'password'} required minLength={8} value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==='login'?'current-password':'new-password'}/><button type="button" onClick={()=>setShow(!show)}>{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>{error&&<p className="zb-auth-error">{error}</p>}<button className="zb-primary zb-auth-submit" disabled={busy}>{busy?'Bekleyin…':mode==='login'?'Giriş yap':'Hesap oluştur'}</button></form><small><ShieldCheck size={13}/> Bilgilerin güvenli bağlantı üzerinden işlenir.</small></>}</div></main>;
}
