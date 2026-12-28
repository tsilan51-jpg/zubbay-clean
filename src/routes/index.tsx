import { createFileRoute, Link } from '@tanstack/react-router';
import { useMemo, useState } from 'react';
import {
  Bell, Bookmark, Check, CheckCircle2, Compass, Crown, Hash, Heart, Home,
  ImagePlus, Mail, MessageCircle, MoreHorizontal, Music2, Plus, Search,
  Send, Settings, ShieldCheck, SlidersHorizontal, Sparkles, Users, X,
  BadgeCheck, Flame, Globe2, Menu, UserRound, Video, ArrowUpRight,
} from 'lucide-react';
import { publicFeed } from '@/lib/zubbay.functions';
import { categoryNames, type Lang } from '@/lib/zubbay';

export const Route = createFileRoute('/')({
  loader: async () => {
    try { return await publicFeed(); } catch { return null; }
  },
  head: () => ({ meta: [
    { title: 'ZubBay — Your world. Your people.' },
    { name: 'description', content: 'İlgi alanlarını keşfet. Dünyayla bağ kur. ZubBay global sosyal akış.' },
  ] }),
  component: ZubBayHome,
});

type Tab = 'Akış' | 'Keşfet' | 'Bildirimler' | 'Mesajlar' | 'Lobiler' | 'Premium' | 'Profil';
const tabs: { name: Tab; icon: typeof Home }[] = [
  { name: 'Akış', icon: Home }, { name: 'Keşfet', icon: Compass },
  { name: 'Bildirimler', icon: Bell }, { name: 'Mesajlar', icon: Mail },
  { name: 'Lobiler', icon: Users }, { name: 'Premium', icon: Crown }, { name: 'Profil', icon: UserRound },
];
const fallbackPosts = [
  { id: 'demo-1', author_id: 'demo-a', body_tr: 'Yeni fikirler, güzel keşifler ve aynı ilgi alanlarını paylaşan insanlarla dolu bir gün. ZubBay’de bugün neler keşfettin? ✨', category: 'quotes', images: [], created_at: new Date().toISOString(), demo: true },
  { id: 'demo-2', author_id: 'demo-b', body_tr: 'Teknoloji dünyasında bu haftanın en ilginç gelişmesi sizce hangisi? Fikirlerinizi konuşalım. 💙', category: 'tech', images: [], created_at: new Date(Date.now() - 3600000).toISOString(), demo: true },
  { id: 'demo-3', author_id: 'demo-c', body_tr: 'Küçük topluluklar, büyük fikirler. İlgi alanına göre yeni bir lobiye katılmayı dene.', category: 'news', images: [], created_at: new Date(Date.now() - 7200000).toISOString(), demo: true },
];
const demoPeople = [
  { name: 'Elif Karaca', username: 'elifkaraca', initials: 'EK', color: 'coral' },
  { name: 'Emre Kaya', username: 'emrekaya', initials: 'EK', color: 'blue' },
  { name: 'Derya Yılmaz', username: 'derya_glow', initials: 'DY', color: 'violet' },
];

function ZubBayHome() {
  const data = Route.useLoaderData();
  const [active, setActive] = useState<Tab>('Akış');
  const [lang, setLang] = useState<Lang>('tr');
  const [query, setQuery] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [liked, setLiked] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);
  const [followed, setFollowed] = useState<string[]>([]);
  const [notice, setNotice] = useState('');
  const [feedMode, setFeedMode] = useState<'Öne çıkanlar' | 'Takip edilenler'>('Öne çıkanlar');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const posts = data?.posts?.length ? data.posts : fallbackPosts;
  const members = data?.members ?? [];
  const channels = data?.channels ?? [];
  const visiblePosts = useMemo(() => posts.filter((p: any) => {
    const categoryMatch = selectedCategory === 'all' || p.category === selectedCategory;
    const text = `${p.body_tr ?? ''} ${p.body_en ?? ''}`.toLocaleLowerCase('tr');
    return categoryMatch && (!query || text.includes(query.toLocaleLowerCase('tr')));
  }), [posts, selectedCategory, query]);
  const say = (message: string) => { setNotice(message); window.setTimeout(() => setNotice(''), 2600); };
  const toggle = (arr: string[], setter: (v: string[]) => void, id: string) => setter(arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id]);

  return <div className="zb-app">
    <header className="zb-topbar">
      <button className="zb-brand" onClick={() => setActive('Akış')} aria-label="ZubBay ana sayfa"><span className="zb-logo">Z</span><span className="zb-word">Zub<span>Bay</span></span></button>
      <div className="zb-top-actions">
        <div className="zb-language"><button className={lang === 'tr' ? 'chosen' : ''} onClick={() => setLang('tr')}>TR</button><button className={lang === 'en' ? 'chosen' : ''} onClick={() => setLang('en')}>EN</button></div>
        <button className="zb-icon-btn" aria-label="Bildirimler" onClick={() => setActive('Bildirimler')}><Bell size={19}/><i/></button>
        <Link to="/auth" className="zb-login-link">Giriş yap</Link><button className="zb-avatar small" onClick={() => setActive('Profil')}>S</button>
      </div>
    </header>

    <div className="zb-layout">
      <aside className="zb-sidebar">
        <nav>{tabs.map(({name, icon: Icon}) => <button key={name} className={`zb-nav-item ${active === name ? 'active' : ''}`} onClick={() => setActive(name)}><Icon size={19}/><span>{name}</span>{name === 'Bildirimler' && <b className="zb-count">3</b>}</button>)}</nav>
        <button className="zb-compose-side" onClick={() => setComposerOpen(true)}><Plus size={18}/> Gönderi oluştur</button>
        <div className="zb-sidebar-bottom"><button onClick={() => say('Ayarlar bölümü sıradaki geliştirme aşamasında.') }><Settings size={17}/> Ayarlar</button><small>© 2026 ZubBay</small></div>
      </aside>

      <main className="zb-main">
        {active === 'Akış' && <>
          <div className="zb-page-head"><div><span className="zb-eyebrow">YOUR WORLD. YOUR PEOPLE.</span><h1>Akış</h1><p>İlgi alanlarından yeni şeyler keşfet.</p></div><button className="zb-filter" onClick={() => setSelectedCategory(selectedCategory === 'all' ? 'beauty' : 'all')}><SlidersHorizontal size={17}/> Filtrele</button></div>
          <div className="zb-feed-tabs"><button className={feedMode === 'Öne çıkanlar' ? 'active' : ''} onClick={() => setFeedMode('Öne çıkanlar')}>Öne çıkanlar</button><button className={feedMode === 'Takip edilenler' ? 'active' : ''} onClick={() => { setFeedMode('Takip edilenler'); say('Takip akışı için giriş yapmalısın.'); }}>Takip edilenler</button></div>
          <div className="zb-composer" onClick={() => setComposerOpen(true)}><div className="zb-avatar">S</div><span>Bugün ne paylaşmak istersin?</span><button><ImagePlus size={17}/></button><button><Video size={17}/></button></div>
          <div className="zb-post-list">{visiblePosts.map((post: any, i: number) => <PostCard key={post.id} post={post} index={i} liked={liked.includes(post.id)} saved={saved.includes(post.id)} onLike={() => toggle(liked,setLiked,post.id)} onSave={() => toggle(saved,setSaved,post.id)} onComment={() => say('Yorumlar için üye girişi gerekli.')} onShare={() => say('Paylaşım bağlantısı hazır olduğunda burada görünecek.')} />)}</div>
        </>}
        {active === 'Keşfet' && <><PageHead title="Keşfet" subtitle="Yeni insanlar, konular ve fikirler."/><div className="zb-search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Konu, kişi veya gönderi ara..."/></div><div className="zb-section-title"><h2>Popüler konular</h2><span>Şimdi konuşuluyor</span></div><div className="zb-topic-grid">{Object.entries(categoryNames).map(([id,names],i)=><button key={id} onClick={() => {setSelectedCategory(id);setActive('Akış')}}><span>#{id}</span><strong>{names[lang === 'tr' ? 0 : 1]}</strong><small>{[12,8,24,6,18,31,9,14][i]} yeni gönderi</small></button>)}</div><div className="zb-section-title"><h2>Önerilen kişiler</h2><span>Sana özel</span></div>{demoPeople.map(person=><PersonRow key={person.username} person={person} followed={followed.includes(person.username)} onFollow={() => toggle(followed,setFollowed,person.username)} />)}</>}
        {active === 'Bildirimler' && <><PageHead title="Bildirimler" subtitle="Sana dair her şey tek yerde."/><div className="zb-empty-state"><div className="zb-empty-icon"><Bell/></div><h3>Bildirimlerin burada görünecek</h3><p>Yeni takipçiler, beğeniler, yorumlar ve bahsetmeler burada listelenecek.</p></div></>}
        {active === 'Mesajlar' && <><PageHead title="Mesajlar" subtitle="Sohbetlerin ve mesaj isteklerin."/><div className="zb-message-tabs"><button className="active">Gelen kutusu</button><button onClick={() => say('Mesaj istekleri bağlantısı kurulacak.')}>Mesaj istekleri <b>2</b></button></div><div className="zb-empty-state compact"><div className="zb-empty-icon"><MessageCircle/></div><h3>Henüz sohbetin yok</h3><p>Bir kullanıcıyla bağlantı kurduğunda mesajların burada görünecek.</p></div></>}
        {active === 'Lobiler' && <><PageHead title="Lobiler" subtitle="İlgi alanlarına göre topluluklara katıl."/><div className="zb-lobby-grid">{(channels.length ? channels : [{id:'a',title:'Glow Collective',category:'beauty',description:'Bakım, güzellik ve iyi hissetme.'},{id:'b',title:'AI & Tomorrow',category:'tech',description:'Teknoloji ve geleceğin fikirleri.'},{id:'c',title:'Bir Satır İlham',category:'quotes',description:'Günlük ilham ve güzel sözler.'}]).map((c:any,i:number)=><div className="zb-lobby" key={c.id}><div className={`zb-lobby-art art-${i%3}`}><Users size={25}/><span>0{i+1}</span></div><div className="zb-lobby-body"><small>{categoryNames[c.category]?.[lang==='tr'?0:1] ?? 'Topluluk'}</small><h3>{c.title}</h3><p>{c.description}</p><button onClick={() => say('Lobiye katılmak için giriş yapmalısın.')}>Lobiye katıl <ArrowUpRight size={15}/></button></div></div>)}</div></>}
        {active === 'Premium' && <><PageHead title="ZubBay Premium" subtitle="Daha fazlasını keşfet. Topluluğunda öne çık."/><div className="zb-premium-hero"><div className="zb-premium-glow"/><Crown size={34}/><span className="zb-eyebrow">ZUBBAY BLUE</span><h2>Bağlantılarını<br/>bir üst seviyeye taşı.</h2><p>Doğrulanmış profil, özel lobiler ve gelişmiş kişiselleştirme.</p><button onClick={() => say('Premium üyelik ve ödeme altyapısı henüz etkin değil.')}>Premium’u keşfet <ArrowUpRight size={16}/></button></div><div className="zb-perks">{[['Doğrulanmış profil','Mavi tik başvurusu ve kimlik doğrulama.'],['Özel lobiler','Üyelere özel topluluklara erişim.'],['Gelişmiş profil','Profilini daha fazla özelleştir.'],['İstatistikler','İçeriklerinin erişimini takip et.']].map(([a,b])=><div key={a}><CheckCircle2/><span><b>{a}</b><small>{b}</small></span></div>)}</div></>}
        {active === 'Profil' && <><PageHead title="Profil" subtitle="Kendini ve ilgi alanlarını tanıt."/><div className="zb-profile-card"><div className="zb-cover"/><div className="zb-profile-main"><div className="zb-avatar profile-avatar">S</div><button className="zb-outline" onClick={() => say('Profil düzenleme için giriş yapmalısın.')}>Profili düzenle</button><h2>ZubBay Kullanıcısı</h2><span className="zb-handle">@zubbay_user</span><p>ZubBay’de yeni keşifler ve güzel bağlantılar. 💙</p><div className="zb-stats"><button onClick={() => say('Takipçi listesi için giriş yapmalısın.')}><b>0</b> Takipçi</button><button onClick={() => say('Takip edilenler listesi için giriş yapmalısın.')}><b>0</b> Takip</button></div><div className="zb-profile-badges"><span><Music2 size={14}/> Profil müziği ekle</span><span><ShieldCheck size={14}/> Hesap doğrulama</span></div></div></div><div className="zb-empty-state compact"><h3>Henüz gönderi yok</h3><p>İlk gönderini paylaşarak profilini oluşturmaya başla.</p><button className="zb-primary" onClick={() => setComposerOpen(true)}>Gönderi oluştur</button></div></>}
      </main>

      <aside className="zb-rightbar"><div className="zb-search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="ZubBay'de ara"/></div><section className="zb-side-card"><div className="zb-section-title"><h3>Gündemdekiler</h3><Flame size={16}/></div>{['#ZubBay','#Teknoloji','#Güzellik','#YeniKeşifler'].map((t,i)=><button className="zb-trend" key={t} onClick={() => {setQuery(t.slice(1));setActive('Keşfet')}}><small>Gündem · {i+1}</small><b>{t}</b><small>{[248,182,96,74][i]} gönderi</small></button>)}</section><section className="zb-side-card"><div className="zb-section-title"><h3>Tanıyor olabilirsin</h3><button onClick={() => setActive('Keşfet')}>Tümü</button></div>{demoPeople.slice(0,2).map(p=><PersonRow key={p.username} person={p} followed={followed.includes(p.username)} onFollow={() => toggle(followed,setFollowed,p.username)} compact/>)}</section><div className="zb-footer-links">Hakkında · Gizlilik · Koşullar · Yardım<br/>© 2026 ZubBay</div></aside>
    </div>

    <nav className="zb-mobile-nav">{tabs.slice(0,5).map(({name,icon:Icon})=><button key={name} className={active===name?'active':''} onClick={() => setActive(name)}><Icon size={19}/><span>{name}</span></button>)}<button className="mobile-plus" onClick={() => setComposerOpen(true)}><Plus size={23}/></button></nav>
    {composerOpen && <div className="zb-modal-backdrop" onClick={() => setComposerOpen(false)}><section className="zb-modal" onClick={e => e.stopPropagation()}><div className="zb-modal-head"><h2>Yeni gönderi</h2><button onClick={() => setComposerOpen(false)}><X/></button></div><textarea value={draft} onChange={e => setDraft(e.target.value)} placeholder="Aklından neler geçiyor?" maxLength={2000}/><div className="zb-modal-foot"><span>{draft.length}/2000</span><button className="zb-primary" disabled={!draft.trim()} onClick={() => {setComposerOpen(false);setDraft('');say('Gönderi paylaşmak için hesabına giriş yapmalısın.')}}><Send size={16}/> Paylaş</button></div><small>Fotoğraf, video ve müzik ekleme seçenekleri hesap bağlantısı tamamlandığında etkinleşecek.</small></section></div>}
    {notice && <div className="zb-toast" role="status">{notice}</div>}
  </div>;
}

function PageHead({title,subtitle}:{title:string;subtitle:string}) { return <div className="zb-page-head"><div><span className="zb-eyebrow">ZUBBAY COMMUNITY</span><h1>{title}</h1><p>{subtitle}</p></div></div>; }
function PersonRow({person,followed,onFollow,compact=false}:{person:any;followed:boolean;onFollow:()=>void;compact?:boolean}) { return <div className={`zb-person ${compact?'compact':''}`}><div className={`zb-avatar ${person.color??'blue'}`}>{person.initials}</div><div className="zb-person-text"><b>{person.name}</b><small>@{person.username}</small></div><button className={followed?'following':''} onClick={onFollow}>{followed?<Check size={15}/>:<Plus size={15}/>}<span>{followed?'Takipte':'Takip et'}</span></button></div>; }
function PostCard({post,index,liked,saved,onLike,onSave,onComment,onShare}:{post:any;index:number;liked:boolean;saved:boolean;onLike:()=>void;onSave:()=>void;onComment:()=>void;onShare:()=>void}) { const person=demoPeople[index%demoPeople.length];const cat=categoryNames[post.category]?.[0]??'Topluluk';return <article className="zb-post"><div className="zb-post-top"><div className={`zb-avatar ${person.color}`}>{person.initials}</div><div className="zb-post-author"><b>{person.name} {index===0&&<BadgeCheck size={14} className="verified"/>}</b><span>@{person.username} · {post.demo?'Öne çıkan':'Yeni gönderi'}</span></div><span className="zb-category-pill">{cat}</span><button className="zb-more" aria-label="Daha fazla"><MoreHorizontal/></button></div><p className="zb-post-copy">{post.body_tr ?? post.body_en}</p>{Array.isArray(post.images)&&post.images.length>0&&<div className="zb-post-media"><img src={post.images[0]} alt="Gönderi görseli" loading="lazy"/></div>}<div className="zb-post-actions"><button className={liked?'selected':''} onClick={onLike}><Heart size={17}/><span>{liked?'Beğenildi':'Beğen'}</span></button><button onClick={onComment}><MessageCircle size={17}/><span>Yorum</span></button><button onClick={onShare}><Send size={16}/><span>Paylaş</span></button><button className={`save-action ${saved?'selected':''}`} onClick={onSave} aria-label="Kaydet"><Bookmark size={17}/></button></div></article>; }
