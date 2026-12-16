import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BedDouble, Building2,
  ChevronDown, Heart, KeyRound, MapPin, Menu, Phone, Ruler, Search,
  ShieldCheck, SlidersHorizontal, Sparkles, X, CarFront, Bath,
} from "lucide-react";

const WHATSAPP_NUMBER = "5562994897943"; // Configure com DDI + DDD + número, somente dígitos.
const PHONE_DISPLAY = "(62) 99489-7943";
const ADDRESS = "Atendimento online — Goiânia e região";

type Property = {
  id: number; title: string; type: "Residencial" | "Comercial"; deal: "Venda" | "Aluguel";
  city: string; neighborhood: string; price: number; beds?: number; baths?: number;
  parking?: number; area?: number; image: string; tag: string; description: string;
};

const properties: Property[] = [
  { id: 1, title: "Residência Vista Dourada", type: "Residencial", deal: "Venda", city: "Goiânia, GO", neighborhood: "Jardim Goiás", price: 1850000, beds: 4, baths: 5, parking: 3, area: 320, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85", tag: "Alto padrão", description: "Uma residência contemporânea com ambientes integrados, iluminação natural e espaços generosos para viver momentos especiais." },
  { id: 2, title: "Casa Jardim das Palmeiras", type: "Residencial", deal: "Venda", city: "Goiânia, GO", neighborhood: "Setor Bueno", price: 980000, beds: 3, baths: 3, parking: 2, area: 210, image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85", tag: "Destaque", description: "Casa elegante, com área social acolhedora, acabamentos atuais e localização privilegiada." },
  { id: 3, title: "Apartamento Horizonte", type: "Residencial", deal: "Aluguel", city: "Goiânia, GO", neighborhood: "Marista", price: 5200, beds: 3, baths: 2, parking: 2, area: 145, image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85", tag: "Pronto para morar", description: "Apartamento amplo e iluminado, com planta inteligente e ótima conexão com os principais pontos da cidade." },
  { id: 4, title: "Cobertura Terraço Nobre", type: "Residencial", deal: "Venda", city: "Goiânia, GO", neighborhood: "Setor Oeste", price: 2350000, beds: 4, baths: 4, parking: 3, area: 285, image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85", tag: "Exclusividade", description: "Cobertura com terraço privativo e espaços pensados para receber com conforto e sofisticação." },
  { id: 5, title: "Sala Comercial Prime", type: "Comercial", deal: "Aluguel", city: "Goiânia, GO", neighborhood: "Setor Bueno", price: 3800, area: 92, image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85", tag: "Oportunidade", description: "Espaço corporativo versátil, pronto para receber seu negócio em uma região estratégica." },
  { id: 6, title: "Casa Contemporânea", type: "Residencial", deal: "Venda", city: "Aparecida de Goiânia, GO", neighborhood: "Jardim Luz", price: 760000, beds: 3, baths: 3, parking: 2, area: 185, image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85", tag: "Novo no catálogo", description: "Arquitetura contemporânea, ambientes bem distribuídos e uma atmosfera perfeita para a família." },
];

const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prime Imóveis | O lugar certo para o seu próximo capítulo" },
      { name: "description", content: "Encontre imóveis residenciais e comerciais para comprar ou alugar com a Prime Imóveis." },
      { property: "og:title", content: "Prime Imóveis" },
      { property: "og:description", content: "Encontramos espaços que combinam com seus planos." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  const [deal, setDeal] = useState("Todos");
  const [type, setType] = useState("Todos");
  const [location, setLocation] = useState("Todas");
  const [maxPrice, setMaxPrice] = useState("不限");
  const [selected, setSelected] = useState<Property | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const filtered = useMemo(() => properties.filter((p) =>
    (deal === "Todos" || p.deal === deal) &&
    (type === "Todos" || p.type === type) &&
    (location === "Todas" || p.city === location || p.neighborhood === location) &&
    (maxPrice === "不限" || p.price <= Number(maxPrice))
  ), [deal, type, location, maxPrice]);

  const whatsapp = (message: string) => {
    if (!WHATSAPP_NUMBER) {
      alert("O WhatsApp da imobiliária ainda precisa ser configurado no projeto.");
      return;
    }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const submitContact = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    whatsapp(`Olá! Sou ${form.name}. Meu contato: ${form.phone}. E-mail: ${form.email}. ${form.message}`);
  };

  return (
    <div className="prime-site min-h-screen overflow-hidden bg-[#f7f8fb] text-[#17243d]">
      <div className="topline"><div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-2 text-[10px] font-semibold uppercase tracking-[.2em] text-white/80 sm:px-10"><span>Curadoria imobiliária • Goiás</span><span className="hidden sm:block">Seu próximo capítulo começa aqui</span><a href="#contato" className="inline-flex items-center gap-2">Atendimento <ArrowUpRight size={12}/></a></div></div>
      <header className="sticky top-0 z-40 border-b border-[#e7e9ef] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
          <a href="#" className="flex items-center gap-3" aria-label="Prime Imóveis - início"><span className="brand-mark"><Building2 size={23}/></span><span><strong className="block font-display text-[21px] leading-none tracking-[.08em]">PRIME</strong><small className="mt-1 block text-[9px] font-semibold uppercase tracking-[.34em] text-[#b38a45]">Imóveis</small></span></a>
          <nav className="hidden items-center gap-9 text-[12px] font-semibold text-[#5c6678] lg:flex"><a className="navlink" href="#imoveis">Imóveis</a><a className="navlink" href="#sobre">A Prime</a><a className="navlink" href="#diferenciais">Diferenciais</a><a className="navlink" href="#contato">Contato</a></nav>
          <a href="#contato" className="gold-button hidden sm:inline-flex">Fale com um corretor <ArrowUpRight size={15}/></a>
          <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-full border border-[#e5e8ef] p-3 lg:hidden" aria-label="Abrir menu">{mobileMenu ? <X size={18}/> : <Menu size={18}/>}</button>
        </div>
        {mobileMenu && <nav className="grid gap-4 border-t border-[#e7e9ef] bg-white px-6 py-5 text-sm font-semibold lg:hidden"><a onClick={() => setMobileMenu(false)} href="#imoveis">Imóveis</a><a onClick={() => setMobileMenu(false)} href="#sobre">A Prime</a><a onClick={() => setMobileMenu(false)} href="#diferenciais">Diferenciais</a><a onClick={() => setMobileMenu(false)} href="#contato">Contato</a></nav>}
      </header>

      <main>
        <section className="hero-prime relative isolate flex min-h-[650px] items-center sm:min-h-[720px]">
          <div className="hero-photo absolute inset-0 -z-20" />
          <div className="hero-overlay absolute inset-0 -z-10"/>
          <div className="hero-orb hero-orb-one"/><div className="hero-orb hero-orb-two"/>
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-24 sm:px-10 lg:grid-cols-[1.05fr_.95fr]">
            <div className="hero-copy max-w-[720px] text-white">
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.25em] backdrop-blur-md"><span className="h-1.5 w-1.5 rounded-full bg-[#d9b46d] shadow-[0_0_12px_#d9b46d]"/> Imóveis selecionados para você</div>
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[.34em] text-[#e4c58c]">Mais que um endereço. Um novo começo.</p>
              <h1 className="font-display text-[clamp(3.25rem,7vw,6.6rem)] leading-[.98] tracking-[-.045em]">O lugar certo para o seu <em className="gold-italic">próximo capítulo.</em></h1>
              <p className="mt-7 max-w-[490px] text-base leading-8 text-white/75 sm:text-lg">Encontramos espaços que combinam com seus planos. Descubra imóveis especiais para viver, investir e realizar.</p>
              <div className="mt-10 flex flex-wrap gap-3"><a href="#imoveis" className="gold-button">Explorar imóveis <ArrowUpRight size={16}/></a><a href="#contato" className="outline-button">Fale com um corretor <ArrowRight size={16}/></a></div>
              <div className="mt-16 flex items-center gap-5 text-[10px] font-semibold uppercase tracking-[.2em] text-white/60"><span className="h-px w-12 bg-[#d8b36b]"/><span>Encontre seu próximo lugar</span><ArrowDown size={14}/></div>
            </div>
            <div className="hero-side hidden lg:block"><div className="hero-glass-card"><span className="text-[10px] uppercase tracking-[.25em] text-[#e3c68f]">A escolha certa faz diferença</span><p className="mt-5 font-display text-4xl leading-tight text-white">Seu espaço.<br/><em className="gold-italic">Sua história.</em></p><div className="my-7 h-px bg-white/20"/><div className="flex items-center justify-between text-xs text-white/70"><span>Curadoria com cuidado</span><Sparkles size={17} className="text-[#e3c68f]"/></div></div></div>
          </div>
          <div className="hero-bottom absolute bottom-0 left-0 right-0 h-24"/>
        </section>

        <section className="relative z-10 mx-auto -mt-8 max-w-[1240px] px-5 sm:px-10">
          <div className="search-panel grid gap-4 rounded-2xl bg-white p-5 shadow-[0_20px_60px_rgba(22,35,60,.12)] sm:grid-cols-2 sm:p-7 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto] lg:items-end">
            <div><label className="filter-label">Estou procurando</label><div className="mt-2 flex rounded-lg bg-[#f4f6fa] p-1">{["Todos","Venda","Aluguel"].map(v=><button key={v} onClick={()=>setDeal(v)} className={`flex-1 rounded-md px-3 py-2.5 text-xs font-semibold transition-all ${deal===v?"bg-[#172b4d] text-white shadow-md":"text-[#69758a] hover:text-[#172b4d]"}`}>{v}</button>)}</div></div>
            <div><label className="filter-label" htmlFor="tipo">Tipo de imóvel</label><div className="select-wrap"><select id="tipo" value={type} onChange={e=>setType(e.target.value)}><option>Todos</option><option>Residencial</option><option>Comercial</option></select><ChevronDown size={15}/></div></div>
            <div><label className="filter-label" htmlFor="local">Localização</label><div className="select-wrap"><select id="local" value={location} onChange={e=>setLocation(e.target.value)}><option value="Todas">Todas as regiões</option><option>Goiânia, GO</option><option>Jardim Goiás</option><option>Setor Bueno</option><option>Marista</option><option>Setor Oeste</option><option>Aparecida de Goiânia, GO</option></select><ChevronDown size={15}/></div></div>
            <div><label className="filter-label" htmlFor="preco">Faixa de preço</label><div className="select-wrap"><select id="preco" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}><option value="不限">Qualquer valor</option><option value="500000">Até R$ 500 mil</option><option value="1000000">Até R$ 1 milhão</option><option value="2000000">Até R$ 2 milhões</option><option value="3000000">Até R$ 3 milhões</option></select><ChevronDown size={15}/></div></div>
            <button onClick={()=>document.getElementById("imoveis")?.scrollIntoView({behavior:"smooth"})} className="search-button"><Search size={17}/> Buscar</button>
          </div>
        </section>

        <section id="imoveis" className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-10">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Seleção Prime</p><h2 className="section-title mt-3">Imóveis em <em>destaque.</em></h2><p className="mt-3 max-w-lg text-sm leading-7 text-[#778196]">Uma seleção de oportunidades para encontrar o espaço que faz sentido para você.</p><p className="mt-3 text-xs font-semibold leading-6 text-[#a17a3b]">CATÁLOGO DEMONSTRATIVO: imóveis, valores e condições são ilustrativos e devem ser confirmados com a imobiliária.</p></div><span className="rounded-full border border-[#e2e6ed] bg-white px-4 py-2 text-xs font-semibold text-[#69758a]">{filtered.length} imóveis encontrados</span></div>
          {filtered.length ? <div className="grid gap-7 sm:grid-cols-2 xl:grid-cols-3">{filtered.map((p,i)=><article key={p.id} className="property-card group" style={{animationDelay:`${i*70}ms`}}><div className="property-image-wrap"><img src={p.image} alt={p.title} className="property-image"/><span className="property-tag">{p.tag}</span><span className="deal-tag">{p.deal}</span><button onClick={()=>setFavorites(f=>f.includes(p.id)?f.filter(x=>x!==p.id):[...f,p.id])} className={`favorite-button ${favorites.includes(p.id)?"is-favorite":""}`} aria-label="Salvar imóvel"><Heart size={17} fill={favorites.includes(p.id)?"currentColor":"none"}/></button><button onClick={()=>setSelected(p)} className="image-view-button">Ver imóvel <ArrowUpRight size={14}/></button></div><div className="p-6"><div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#a17a3b]"><MapPin size={12}/>{p.neighborhood} · {p.city}</div><h3 className="font-display text-[25px] leading-tight text-[#172b4d]">{p.title}</h3><div className="mt-5 flex items-center gap-4 border-b border-[#edf0f4] pb-5 text-[11px] text-[#7b8494]">{p.beds!==undefined&&<span className="inline-flex items-center gap-1.5"><BedDouble size={14}/>{p.beds} quartos</span>}{p.baths!==undefined&&<span className="inline-flex items-center gap-1.5"><Bath size={14}/>{p.baths} banhos</span>}{p.area!==undefined&&<span className="inline-flex items-center gap-1.5"><Ruler size={14}/>{p.area} m²</span>}</div><div className="mt-5 flex items-end justify-between gap-3"><div><span className="block text-[10px] uppercase tracking-[.16em] text-[#9aa2af]">{p.deal==="Venda"?"Valor do imóvel":"Valor mensal"}</span><strong className="mt-1 block text-xl font-semibold text-[#172b4d]">{money(p.price)}{p.deal==="Aluguel"&&<small className="text-xs font-normal text-[#8b93a1]"> /mês</small>}</strong></div><button onClick={()=>setSelected(p)} className="interest-button">Tenho interesse <ArrowUpRight size={14}/></button></div></div></article>)}</div> : <div className="rounded-2xl border border-dashed border-[#cfd6e1] bg-white p-12 text-center"><SlidersHorizontal className="mx-auto text-[#b18a4d]"/><h3 className="mt-4 font-display text-2xl">Nenhum imóvel encontrado</h3><p className="mt-2 text-sm text-[#7b8494]">Tente ajustar os filtros para ver outras opções.</p><button onClick={()=>{setDeal("Todos");setType("Todos");setLocation("Todas");setMaxPrice("不限")}} className="mt-5 text-sm font-semibold text-[#a17a3b] underline">Limpar filtros</button></div>}
          <p className="mt-8 text-center text-[11px] leading-6 text-[#9aa2af]">Imóveis ilustrativos para demonstração. Disponibilidade, valores e características devem ser confirmados com a equipe Prime Imóveis.</p>
        </section>

        <section id="sobre" className="about-section relative overflow-hidden py-24 sm:py-32"><div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-10 lg:grid-cols-2"><div className="about-image-wrap"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85" alt="Arquitetura contemporânea de alto padrão" className="about-image"/><div className="about-stamp"><span>PRIME</span><small>Escolhas que<br/>transformam vidas</small></div></div><div className="max-w-xl"><p className="eyebrow eyebrow-light">Sobre a Prime</p><h2 className="section-title section-title-light mt-4">Encontrar um imóvel é encontrar <em>possibilidades.</em></h2><p className="mt-7 text-sm leading-8 text-white/65">A Prime Imóveis conecta pessoas a espaços que acompanham seus planos. Atuamos com venda, locação e administração de imóveis residenciais e comerciais, valorizando cada etapa da sua jornada.</p><p className="mt-4 text-sm leading-8 text-white/65">Nosso compromisso é oferecer atendimento próximo, informações claras e uma experiência segura para que sua próxima escolha seja feita com confiança.</p><a href="#contato" className="gold-button mt-9">Conheça nosso atendimento <ArrowUpRight size={15}/></a></div></div></section>

        <section id="diferenciais" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10"><div className="text-center"><p className="eyebrow">Uma jornada mais tranquila</p><h2 className="section-title mt-3">Confiança em cada <em>etapa.</em></h2></div><div className="mt-14 grid gap-5 md:grid-cols-3"><div className="value-card"><span className="value-icon"><ShieldCheck/></span><h3>Transparência</h3><p>Informações claras para você avaliar cada oportunidade com tranquilidade.</p></div><div className="value-card"><span className="value-icon"><Sparkles/></span><h3>Curadoria cuidadosa</h3><p>Seleção de imóveis considerando localização, características e seus objetivos.</p></div><div className="value-card"><span className="value-icon"><KeyRound/></span><h3>Acompanhamento próximo</h3><p>Atendimento humano para orientar você da primeira conversa aos próximos passos.</p></div></div></section>

        <section id="contato" className="contact-section py-24"><div className="mx-auto grid max-w-[1240px] gap-14 px-5 sm:px-10 lg:grid-cols-[.85fr_1.15fr]"><div className="text-white"><p className="eyebrow eyebrow-light">Vamos conversar?</p><h2 className="section-title section-title-light mt-4">O próximo capítulo pode começar <em>agora.</em></h2><p className="mt-6 max-w-md text-sm leading-8 text-white/65">Conte o que você procura. Nossa equipe poderá ajudar a encontrar opções alinhadas aos seus planos.</p><div className="mt-10 space-y-5 text-sm text-white/80"><p className="flex items-center gap-3"><Phone size={17} className="text-[#d7b36e]"/>{PHONE_DISPLAY}</p><p className="flex items-center gap-3"><MapPin size={17} className="text-[#d7b36e]"/>{ADDRESS}</p></div></div><form onSubmit={submitContact} className="contact-form"><h3 className="font-display text-3xl text-[#172b4d]">Fale com a Prime</h3><p className="mt-2 text-sm text-[#8791a1]">Preencha seus dados e conte como podemos ajudar.</p><div className="mt-7 grid gap-4 sm:grid-cols-2"><label className="form-field">Nome completo<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Como podemos chamar você?"/></label><label className="form-field">Telefone<input required value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="(00) 00000-0000"/></label><label className="form-field sm:col-span-2">E-mail<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="voce@email.com"/></label><label className="form-field sm:col-span-2">O que você procura?<textarea required rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Quero comprar, alugar ou anunciar um imóvel..."/></label></div><button type="submit" className="gold-button mt-6 w-full justify-center">Enviar mensagem pelo WhatsApp <ArrowUpRight size={15}/></button><p className="mt-3 text-center text-[10px] text-[#9aa2af]">O envio depende da configuração do WhatsApp oficial da imobiliária.</p></form></div></section>
      </main>
      <footer className="bg-[#101d34] px-5 py-8 text-white/55 sm:px-10"><div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center"><div className="flex items-center gap-3"><span className="brand-mark brand-mark-footer"><Building2 size={18}/></span><span className="font-semibold tracking-[.2em] text-white">PRIME IMÓVEIS</span></div><span>© {new Date().getFullYear()} Prime Imóveis. Todos os direitos reservados.</span><a href="#top" className="inline-flex items-center gap-2 hover:text-white">Voltar ao topo <ArrowUpRight size={13}/></a></div></footer>

      <button onClick={()=>whatsapp("Olá! Gostaria de falar com um corretor da Prime Imóveis.")} className="whatsapp-float" aria-label="Falar pelo WhatsApp"><Phone size={20}/><span>Fale com um corretor</span></button>
      {selected && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><div className="property-modal"><button onClick={()=>setSelected(null)} className="modal-close" aria-label="Fechar"><X/></button><img src={selected.image} alt={selected.title} className="h-64 w-full object-cover sm:h-80"/><div className="p-6 sm:p-9"><span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#a17a3b]">{selected.deal} · {selected.type}</span><h2 className="mt-2 font-display text-3xl text-[#172b4d]">{selected.title}</h2><p className="mt-2 flex items-center gap-2 text-sm text-[#7b8494]"><MapPin size={14}/>{selected.neighborhood} · {selected.city}</p><strong className="mt-5 block text-2xl text-[#172b4d]">{money(selected.price)}{selected.deal==="Aluguel"?" /mês":""}</strong><p className="mt-5 text-sm leading-7 text-[#68758a]">{selected.description}</p><div className="mt-6 flex flex-wrap gap-4 text-xs text-[#68758a]">{selected.beds!==undefined&&<span className="flex items-center gap-2"><BedDouble size={15}/>{selected.beds} quartos</span>}{selected.baths!==undefined&&<span className="flex items-center gap-2"><Bath size={15}/>{selected.baths} banheiros</span>}{selected.parking!==undefined&&<span className="flex items-center gap-2"><CarFront size={15}/>{selected.parking} vagas</span>}{selected.area!==undefined&&<span className="flex items-center gap-2"><Ruler size={15}/>{selected.area} m²</span>}</div><button onClick={()=>whatsapp(`Olá! Tenho interesse no imóvel: ${selected.title} (${selected.deal}). Gostaria de mais informações.`)} className="gold-button mt-8 w-full justify-center">Tenho interesse neste imóvel <ArrowUpRight size={15}/></button></div></div></div>}
    </div>
  );
}
