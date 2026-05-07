import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, MapPin, Calendar, Users, ShieldCheck, Headphones, Sparkles, HandHeart, Briefcase, Ship, Plane, CheckCircle2, Star } from "lucide-react";
import api from "../lib/api";
import PackageCard from "../components/common/PackageCard";
import { AGENTS } from "../data/agents";
import axios from "axios";
const HERO_IMG = "https://images.unsplash.com/photo-1773802352708-ede62ced59bb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHw0fHxmYW1pbHklMjBiZWFjaCUyMHJlc29ydCUyMHZhY2F0aW9ufGVufDB8fHx8MTc3NjQwMzUyNHww&ixlib=rb-4.1.0&q=85";


export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [agents, setAgents] = useState([]);
  const [search, setSearch] = useState({ destination: "", date: "", travelers: 2 });
  const navigate = useNavigate();
  const [category, setCategories] = useState([]);

  
  const getPackages = async () => {
    try {
      const response = await axios.get("http://localhost:3001/api/v1/package/all"); // ajusta a URL
      setFeatured(response.data);
    } catch (error) {
      console.error("Erro ao buscar agents:", error);
    }
  };
  
  useEffect(() => {
    getPackages();
  }, [featured]);
  
  
  console.log("packages:  ",featured)
  
  













  

  const getAgents = async () => {
    try {
      const response = await axios.get("http://localhost:3001/api/v1/member/all"); // ajusta a URL
      setAgents(response.data);
    } catch (error) {
      console.error("Erro ao buscar agents:", error);
    }
  };
 
 
  useEffect(() => {
    getAgents();
  }, [agents]);

  console.log("agents:  ",agents)












  const onSearch = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (search.destination) p.set("destination", search.destination);
    navigate(`/pacotes?${p.toString()}`);
  };



  const getCategories = async () => {
    try {
      const response = await axios.get("http://localhost:3001/api/v1/category/all"); // ajusta a URL
      setCategories(response.data);
    } catch (error) {
      console.error("Erro ao buscar agents:", error);
    }
  };

  useEffect(() => {
    getCategories();
  }, [category]);


console.log("categories:  ",category)


  return (
    <main className="App" data-testid="home-page">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Família em férias" className="w-full h-full object-cover" />
          <div className="absolute inset-0 vv-gradient-hero" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-24 pb-40 md:pt-32 md:pb-56">
          <div className="max-w-3xl text-white">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-medium tracking-wide">
              <Sparkles size={14} className="text-[#FFB700]" /> Agência com mais de 4.8★ em satisfação
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight" data-testid="hero-title">
              Viagens completas, seguras <br /> e <span className="text-[#FFB700]">memoráveis.</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-white/85 max-w-xl leading-relaxed">
              Pacotes próprios, atendimento humano e acompanhamento antes, durante e depois da viagem. Desenhamos a experiência perfeita para si.
            </p>
          </div>
        </div>

        {/* Overlapping search card */}
        <div className="relative max-w-6xl mx-auto px-6 lg:px-10 -mt-24 md:-mt-28 pb-6">
          <form
            onSubmit={onSearch}
            className="bg-white rounded-2xl shadow-2xl border border-[#E5E5E5] p-4 md:p-6 grid grid-cols-1 md:grid-cols-[1.4fr_1fr_0.8fr_auto] gap-3 items-stretch"
            data-testid="hero-search-form"
          >
            <label className="flex items-center gap-3 border border-[#E5E5E5] rounded-xl px-4 py-3">
              <MapPin size={18} className="text-[#003B95]" />
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-wider text-[#595959]">Destino</div>
                <input
                  value={search.destination}
                  onChange={(e) => setSearch({ ...search, destination: e.target.value })}
                  placeholder="Paris, Dubai, Maldivas…"
                  className="w-full outline-none text-sm placeholder:text-[#9a9a9a]"
                  data-testid="search-destination"
                />
              </div>
            </label>
            <label className="flex items-center gap-3 border border-[#E5E5E5] rounded-xl px-4 py-3">
              <Calendar size={18} className="text-[#003B95]" />
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-wider text-[#595959]">Data prevista</div>
                <input
                  type="date"
                  value={search.date}
                  onChange={(e) => setSearch({ ...search, date: e.target.value })}
                  className="w-full outline-none text-sm"
                  data-testid="search-date"
                />
              </div>
            </label>
            <label className="flex items-center gap-3 border border-[#E5E5E5] rounded-xl px-4 py-3">
              <Users size={18} className="text-[#003B95]" />
              <div className="flex-1">
                <div className="text-[10px] uppercase tracking-wider text-[#595959]">Viajantes</div>
                <input
                  type="number" min="1" max="20"
                  value={search.travelers}
                  onChange={(e) => setSearch({ ...search, travelers: Number(e.target.value) })}
                  className="w-full outline-none text-sm"
                  data-testid="search-travelers"
                />
              </div>
            </label>
            <button type="submit" className="vv-btn-primary flex items-center justify-center gap-2 text-sm" data-testid="search-submit">
              <Search size={16} /> Pesquisar
            </button>
          </form>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { icon: ShieldCheck, title: "Reserva segura", desc: "RNAVT e pagamentos protegidos" },
          { icon: Headphones, title: "Suporte 24/7", desc: "Antes, durante e depois" },
          { icon: HandHeart, title: "Atendimento humano", desc: "Consultor dedicado" },
          { icon: Plane, title: "Pacotes próprios", desc: "Experiências diferenciadoras" },
        ].map((b, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="w-11 h-11 rounded-xl bg-[#EBF3FF] text-[#003B95] flex items-center justify-center flex-shrink-0">
              <b.icon size={20} />
            </span>
            <div>
              <div className="font-semibold text-sm text-[#1A1A1A]">{b.title}</div>
              <div className="text-xs text-[#595959]">{b.desc}</div>
            </div>
          </div>
        ))}
      </section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="flex items-end justify-between mb-6">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">Para todos os perfis</div>
            <h2 className="vv-section-title text-3xl md:text-4xl mt-2">Viagens à sua medida</h2>
          </div>
          <Link to="/pacotes" className="hidden md:inline text-sm font-semibold text-[#003B95] hover:underline">Ver todos os pacotes →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {category.map((c) => (
            <Link
              key={c.id}
              to={`/pacotes?category=${c.id}`}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden group"
              data-testid={`category-${c.id}`}
            >
              <img src={c.img} alt={c.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white font-['Outfit'] font-semibold">{c.label}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PACKAGES */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">Pacotes em destaque</div>
            <h2 className="vv-section-title text-3xl md:text-4xl mt-2">Experiências mais procuradas</h2>
          </div>
          <Link to="/pacotes" className="text-sm font-semibold text-[#003B95] hover:underline">Ver todos →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="featured-packages">
          {featured.slice(0, 6).map((p, idx) => (
            <div key={p.id} className="vv-fade-up" style={{ animationDelay: `${idx * 60}ms` }}>
              <PackageCard pkg={p} />
            </div>
          ))}
        </div>
      </section>

      {/* SEGMENTS */}
      <section className="bg-[#EBF3FF] py-16 mt-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">Soluções profissionais</div>
            <h2 className="vv-section-title text-3xl md:text-4xl mt-2">Muito mais do que reservas.</h2>
            <p className="text-[#595959] mt-4 leading-relaxed max-w-xl">
              Empresas, escolas, igrejas, associações e grupos organizados encontram na VoyageViagens um parceiro de confiança para viagens corporativas, incentivos, congressos e peregrinações.
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: Briefcase, t: "Viagens corporativas", d: "Gestão completa para empresas e profissionais." },
                { icon: HandHeart, t: "Grupos organizados", d: "Escolas, igrejas, associações e instituições." },
                { icon: Ship, t: "Incentivos & eventos", d: "Experiências que unem e motivam equipas." },
                { icon: CheckCircle2, t: "Apoio a vistos", d: "Documentação e acompanhamento." },
              ].map((x, i) => (
                <div key={i} className="bg-white rounded-xl p-4 border border-white">
                  <x.icon size={20} className="text-[#003B95]" />
                  <div className="mt-2 font-semibold text-sm">{x.t}</div>
                  <div className="text-xs text-[#595959]">{x.d}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3">
              <Link to="/empresas" className="vv-btn-secondary text-sm" data-testid="cta-empresas">Empresas</Link>
              <Link to="/grupos" className="vv-btn-primary text-sm" data-testid="cta-grupos">Grupos</Link>
            </div>
          </div>
          <div className="relative aspect-[5/4] rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1681993608480-36d3226ecf71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBhZ2VuY3klMjBzbWlsaW5nJTIwY3VzdG9tZXIlMjBzdXBwb3J0fGVufDB8fHx8MTc3NjQwMzUyNHww&ixlib=rb-4.1.0&q=85"
              alt="Atendimento próximo"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl p-4 flex items-center gap-3 shadow-xl">
              <img src="https://i.pravatar.cc/64?img=13" alt="" className="w-11 h-11 rounded-full" />
              <div className="flex-1">
                <div className="font-semibold text-sm">Ana Ribeiro</div>
                <div className="text-xs text-[#595959]">Consultora de viagens · Respondo em &lt; 15 min</div>
              </div>
              <a href="https://wa.me/351910000000" target="_blank" rel="noreferrer" className="vv-btn-primary !py-2 !px-3 text-xs" data-testid="whatsapp-cta">WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM TEASER */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16" data-testid="home-team-section">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">A nossa equipa</div>
            <h2 className="vv-section-title text-3xl md:text-4xl mt-2">Consultores com nome, rosto e telefone.</h2>
            <p className="text-[#595959] mt-2 max-w-xl text-sm">Cada viagem é acompanhada por um especialista dedicado — ligue, escreva ou mande WhatsApp directo.</p>
          </div>
          <Link to="/equipa" className="text-sm font-semibold text-[#003B95] hover:underline" data-testid="home-team-link">Conhecer toda a equipa →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {agents.map((a) => (
            <Link
              key={a._id}
              to="/equipa"
              className="vv-card overflow-hidden group block"
              data-testid={`home-agent-${a._id}`}
            >
              <div className="aspect-square overflow-hidden">
                <img src={a.photo} alt={a.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-3">
                <div className="font-['Outfit'] font-semibold text-sm text-[#1A1A1A] truncate">{a.name}</div>
                <div className="text-[11px] text-[#0071C2] font-semibold mt-0.5 truncate">{a.specialty}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="text-center mb-10">
          <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">Quem viaja connosco recomenda</div>
          <h2 className="vv-section-title text-3xl md:text-4xl mt-2">A confiança de milhares de viajantes</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Carla & Pedro", city: "Lisboa", text: "A lua-de-mel nas Maldivas foi perfeita. Tudo organizado ao detalhe e suporte 24/7 impecável." },
            { name: "Sofia Martins", city: "Porto", text: "Levamos a equipa a Madrid para um incentivo. Logística brutal e a equipa adorou." },
            { name: "Grupo Santa Luzia", city: "Braga", text: "Peregrinação a Fátima/Santiago muito bem acompanhada do início ao fim. Recomendamos!" },
          ].map((t, i) => (
            <div key={i} className="vv-card p-6">
              <div className="flex items-center gap-1 text-[#FFB700]">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={16} fill="#FFB700" />)}
              </div>
              <p className="mt-3 text-sm text-[#1A1A1A] leading-relaxed">“{t.text}”</p>
              <div className="mt-4 pt-4 border-t border-[#F0F0F0] text-xs">
                <span className="font-semibold text-[#1A1A1A]">{t.name}</span>
                <span className="text-[#595959]"> · {t.city}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
          <div className="relative rounded-3xl overflow-hidden bg-[#003B95] p-10 md:p-16">
            <div className="absolute -right-16 -top-16 w-96 h-96 rounded-full bg-[#0071C2]/40 blur-3xl" />
            <div className="absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-[#FFB700]/20 blur-3xl" />
            <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
              <div>
                <h2 className="text-white font-['Outfit'] text-3xl md:text-4xl font-bold">Não encontra o pacote ideal?</h2>
                <p className="text-white/80 mt-3 max-w-xl">Peça um orçamento personalizado. Desenhamos a sua viagem de raiz — destino, datas, alojamento, experiências.</p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link to="/orcamento" className="vv-btn-primary" data-testid="cta-orcamento">Pedir orçamento grátis</Link>
                <a href="https://wa.me/351910000000" target="_blank" rel="noreferrer" className="vv-btn-secondary bg-white !text-[#003B95] hover:!bg-[#EBF3FF]">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
