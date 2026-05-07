import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, Users2, Rocket, ShieldCheck, CalendarCheck, LineChart } from "lucide-react";

export default function Corporate() {
  return (
    <main className="App" data-testid="corporate-page">
      <section className="relative overflow-hidden bg-[#003B95] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#FFB700] font-semibold">Viagens corporativas</span>
            <h1 className="vv-section-title text-white text-4xl md:text-5xl mt-3">Viaje, reúna, motive. <br /> Sem preocupações.</h1>
            <p className="text-white/80 mt-5 max-w-xl">Gestão completa de viagens de negócios, incentivos, convenções e eventos. Para pequenas equipas e para grandes grupos.</p>
            <div className="mt-6 flex gap-3">
              <Link to="/orcamento?segment=corporativo" className="vv-btn-primary" data-testid="corp-quote">Pedir proposta</Link>
              <a href="https://wa.me/351910000000" className="vv-btn-secondary bg-white !text-[#003B95]">WhatsApp</a>
            </div>
          </div>
          <div className="relative aspect-[5/4] rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=1200&q=80" alt="" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Briefcase, t: "Business Travel", d: "Gestão de voos, hotéis e transfers para colaboradores." },
            { icon: Rocket, t: "Incentivos", d: "Viagens de recompensa que fidelizam equipas." },
            { icon: Users2, t: "Eventos & Congressos", d: "Logística ponta-a-ponta para eventos internacionais." },
            { icon: ShieldCheck, t: "Política de viagens", d: "Desenhamos a política ideal para a sua empresa." },
            { icon: CalendarCheck, t: "Gestão 24/7", d: "Assistência imediata em qualquer parte do mundo." },
            { icon: LineChart, t: "Relatórios & savings", d: "Análise de gastos e otimização contínua." },
          ].map((x, i) => (
            <div key={i} className="vv-card p-6">
              <x.icon size={28} className="text-[#003B95]" />
              <div className="mt-4 font-['Outfit'] font-semibold text-lg">{x.t}</div>
              <div className="text-sm text-[#595959] mt-1">{x.d}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
