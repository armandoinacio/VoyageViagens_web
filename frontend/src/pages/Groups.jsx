import React from "react";
import { Link } from "react-router-dom";
import { Users2, BookOpen, Church, Flag, HeartHandshake } from "lucide-react";

export default function Groups() {
  return (
    <main className="App" data-testid="groups-page">
      <section className="relative">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1558642084-fd07fae5282e?auto=format&fit=crop&w=1600&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#00224F]/70" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24 text-white">
          <span className="text-xs uppercase tracking-widest text-[#FFB700] font-semibold">Grupos organizados</span>
          <h1 className="vv-section-title text-white text-4xl md:text-5xl mt-3 max-w-3xl">Juntos chega-se mais longe.</h1>
          <p className="text-white/85 mt-4 max-w-2xl">Escolas, igrejas, associações, instituições, clubes e grupos de amigos. Coordenamos tudo para que cada elemento viva a experiência ao máximo.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/orcamento?segment=grupo" className="vv-btn-primary" data-testid="group-quote">Pedir orçamento de grupo</Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: BookOpen, t: "Escolas", d: "Viagens de finalistas, intercâmbios e visitas de estudo." },
          { icon: Church, t: "Igrejas", d: "Peregrinações a Fátima, Santiago, Terra Santa, Roma." },
          { icon: Users2, t: "Associações", d: "Excursões culturais, sociais e desportivas." },
          { icon: Flag, t: "Instituições", d: "Programas sénior, culturais e sociais." },
        ].map((x, i) => (
          <div key={i} className="vv-card p-6">
            <x.icon size={28} className="text-[#003B95]" />
            <div className="font-['Outfit'] font-semibold mt-3">{x.t}</div>
            <div className="text-sm text-[#595959]">{x.d}</div>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <div className="vv-card p-8 md:p-12 bg-[#EBF3FF] flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
          <div>
            <HeartHandshake size={32} className="text-[#003B95]" />
            <h3 className="font-['Outfit'] font-bold text-2xl mt-2">Gratuidades para responsáveis</h3>
            <p className="text-[#595959] mt-2 max-w-xl">Condições especiais para professores, diretores espirituais, coordenadores e organizadores de grupo.</p>
          </div>
          <Link to="/orcamento?segment=grupo" className="vv-btn-primary">Pedir condições</Link>
        </div>
      </section>
    </main>
  );
}
