import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, MapPin, Clock, Check, X, Calendar, Users, ArrowRight } from "lucide-react";
import api from "../lib/api";
import axios from "axios";
export default function PackageDetail() {
  const { id } = useParams();
  const [pkg, setPkg] = useState(null);
  const [imgIdx, setImgIdx] = useState(0);


  const getPackages = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/api/v1/package/${id}`); // ajusta a URL
      setPkg(response.data);
    } catch (error) {
      console.error("Erro ao buscar agents:", error);
    }
  };
  
  useEffect(() => {
    getPackages();
  }, [pkg,id]);
  
  
  console.log("packages:  ",pkg)
  
  






  if (pkg === null) return <div className="max-w-7xl mx-auto px-6 py-20 text-center text-[#595959]">A carregar…</div>;
  if (pkg === false) return <div className="max-w-7xl mx-auto px-6 py-20 text-center">
    <h2 className="text-2xl font-bold">Pacote não encontrado</h2>
    <Link to="/pacotes" className="vv-btn-primary inline-block mt-4">Ver todos os pacotes</Link>
  </div>;

  const gallery = [pkg.heroImage, ...(pkg.gallery || [])];

  return (
    <main className="App" data-testid="package-detail-page">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-8">
        <div className="text-xs text-[#595959] mb-2">
          <Link to="/" className="hover:underline">Início</Link> · <Link to="/pacotes" className="hover:underline">Pacotes</Link> · {pkg.destination}
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-sm text-[#595959]">
              <MapPin size={14} /> {pkg.destination}, {pkg.country}
            </div>
            <h1 className="vv-section-title text-3xl md:text-5xl mt-2" data-testid="package-title">{pkg.title}</h1>
            <div className="flex items-center gap-4 mt-3 text-sm">
              <span className="flex items-center gap-1"><Star size={16} fill="#FFB700" className="text-[#FFB700]" /> {pkg.rating}</span>
              <span className="flex items-center gap-1 text-[#595959]"><Clock size={14} /> {pkg.durationDays} dias</span>
              <span className="vv-chip">{pkg.category}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase tracking-wider text-[#595959]">Desde</div>
            <div className="text-3xl md:text-4xl font-['Outfit'] font-bold text-[#003B95]" data-testid="package-price">€{pkg.priceEur.toLocaleString("pt-PT")}</div>
            <div className="text-xs text-[#595959]">por pessoa</div>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-6">
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-3 h-[420px]">
          <div className="rounded-2xl overflow-hidden bg-[#F5F5F5]">
            <img src={gallery[imgIdx]} alt={pkg.title} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-2 gap-3 h-full">
            {gallery.slice(0, 4).map((img, i) => (
              <button
                key={i}
                onClick={() => setImgIdx(i)}
                className={`rounded-2xl overflow-hidden relative ${i === imgIdx ? "ring-2 ring-[#003B95]" : ""}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-10 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
        <div>
          <section className="mb-10">
            <h2 className="vv-section-title text-2xl mb-3">Sobre esta viagem</h2>
            <p className="text-[#1A1A1A] leading-relaxed">{pkg.longDesc}</p>
            <div className="mt-6 flex flex-wrap gap-2" data-testid="package-highlights">
              {pkg.highlights.map((h, i) => (
                <span key={i} className="vv-chip"><Check size={12} /> {h}</span>
              ))}
            </div>
          </section>

          <section className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="vv-card p-5">
              <h3 className="font-['Outfit'] font-semibold text-lg mb-3 flex items-center gap-2 text-[#008234]"><Check size={18} /> Incluído</h3>
              <ul className="space-y-2 text-sm text-[#1A1A1A]">
                {pkg.includes.map((x, i) => <li key={i} className="flex gap-2"><Check size={14} className="text-[#008234] mt-0.5 flex-shrink-0" /><span>{x}</span></li>)}
              </ul>
            </div>
            <div className="vv-card p-5">
              <h3 className="font-['Outfit'] font-semibold text-lg mb-3 flex items-center gap-2 text-[#D4111E]"><X size={18} /> Não incluído</h3>
              <ul className="space-y-2 text-sm text-[#1A1A1A]">
                {pkg.excludes.map((x, i) => <li key={i} className="flex gap-2"><X size={14} className="text-[#D4111E] mt-0.5 flex-shrink-0" /><span>{x}</span></li>)}
              </ul>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="vv-section-title text-2xl mb-4">Itinerário</h2>
            <ol className="space-y-4">
              {pkg.itinerary.map((d, i) => (
                <li key={i} className="relative pl-10">
                  <span className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#003B95] text-white font-semibold flex items-center justify-center text-sm">{d.day}</span>
                  <div className="vv-card p-4">
                    <div className="font-['Outfit'] font-semibold">{d.title}</div>
                    <p className="text-sm text-[#595959] mt-1">{d.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Sticky booking card */}
        <aside className="lg:sticky lg:top-20 h-fit">
          <div className="vv-card p-6">
            <div className="text-xs uppercase tracking-wider text-[#595959]">Reservar agora</div>
            <div className="mt-1 text-3xl font-['Outfit'] font-bold text-[#003B95]">€{pkg.priceEur.toLocaleString("pt-PT")}</div>
            <div className="text-xs text-[#595959] mb-5">por pessoa · taxas incluídas</div>

            <div className="space-y-3 mb-5">
              <div className="flex items-center gap-2 text-sm"><Calendar size={14} className="text-[#003B95]" /> Próximas datas:</div>
              <div className="flex flex-wrap gap-2">
                {pkg.departureDates.slice(0, 4).map((d, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded-full bg-[#EBF3FF] text-[#003B95]">{new Date(d).toLocaleDateString("pt-PT")}</span>
                ))}
              </div>
            </div>

            <Link
              to={`/reservar/${pkg.id}`}
              className="vv-btn-primary w-full flex items-center justify-center gap-2"
              data-testid="book-now-btn"
            >
              Reservar agora <ArrowRight size={16} />
            </Link>
            <Link
              to={`/orcamento?destino=${encodeURIComponent(pkg.destination)}`}
              className="mt-3 block text-center text-sm font-semibold text-[#003B95] hover:underline"
              data-testid="custom-quote-btn"
            >
              Preferir uma versão à medida? Pedir orçamento →
            </Link>

            <div className="mt-6 pt-5 border-t border-[#F0F0F0] text-xs text-[#595959] space-y-2">
              <div className="flex items-center gap-2"><Users size={12} /> Consultor dedicado</div>
              <div className="flex items-center gap-2"><Clock size={12} /> Resposta em &lt; 15 min</div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
