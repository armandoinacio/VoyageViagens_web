import React from "react";
import { Link } from "react-router-dom";
import { FileCheck2, ShieldCheck, MapPinned, Headphones, Plane, CreditCard } from "lucide-react";

export default function Services() {
  const items = [
    { icon: FileCheck2, t: "Apoio a vistos", d: "Preparamos toda a documentação para EUA, Reino Unido, Canadá, Dubai, China, Schengen e muito mais." },
    { icon: ShieldCheck, t: "Seguros de viagem", d: "Coberturas premium com apoio médico 24/7 e proteção para toda a família." },
    { icon: MapPinned, t: "Roteiros personalizados", d: "Desenhamos o seu roteiro à medida — gastronomia, aventura, cultura, bem-estar." },
    { icon: Plane, t: "Voos & hotéis avulso", d: "Reserva com assessoria humana, alternativas e condições especiais." },
    { icon: Headphones, t: "Consultoria & briefings", d: "Conselhos práticos sobre clima, documentação, vacinas e dicas locais." },
    { icon: CreditCard, t: "Pagamento em prestações", d: "Planos de pagamento flexíveis com parceiros bancários." },
  ];
  return (
    <main className="App" data-testid="services-page">
      <section className="bg-[#EBF3FF] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">Serviços</div>
          <h1 className="vv-section-title text-4xl md:text-5xl mt-2">Muito mais do que vender viagens.</h1>
          <p className="text-[#595959] mt-3 max-w-2xl">Tratamos de tudo o que rodeia a sua experiência: vistos, seguros, consultoria, documentação e pós-venda.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((x, i) => (
          <div key={i} className="vv-card p-6">
            <x.icon size={28} className="text-[#003B95]" />
            <div className="mt-4 font-['Outfit'] font-semibold text-lg">{x.t}</div>
            <div className="text-sm text-[#595959] mt-1">{x.d}</div>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <div className="vv-card p-8 bg-[#003B95] text-white flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
          <div>
            <h3 className="font-['Outfit'] font-bold text-2xl">Precisa de ajuda?</h3>
            <p className="text-white/80 mt-2">Consultores humanos prontos a responder-lhe em minutos.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/orcamento" className="vv-btn-primary">Pedir proposta</Link>
            <a href="https://wa.me/351910000000" className="vv-btn-secondary bg-white !text-[#003B95]">WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  );
}
