import React,{useState,useEffect}from "react";
import { Phone, Mail, Languages, MessageCircle } from "lucide-react";
import { AGENTS } from "../data/agents";
import axios from "axios";
export default function Agents() {
  const [agents, setAgents] = useState([]);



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


  return (
    <main className="App" data-testid="agents-page">
      <section className="bg-[#EBF3FF] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
          <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">Equipa</div>
          <h1 className="vv-section-title text-3xl md:text-5xl mt-2">Conheça quem desenha a sua viagem.</h1>
          <p className="text-[#595959] mt-3 max-w-2xl">
            Pessoas reais, com nome, rosto e telefone directo. Cada consultor é especialista no seu segmento — escolha quem fala consigo.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="agents-grid">
        {agents.map((a, idx) => (
          <article
            key={a._id}
            className="vv-card p-6 vv-fade-up"
            style={{ animationDelay: `${idx * 60}ms` }}
            data-testid={`agent-card-${a._id}`}
          >
            <div className="flex items-center gap-4">
              <img
                src={a.photo}
                alt={a.name}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-[#EBF3FF]"
                loading="lazy"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-['Outfit'] text-lg font-semibold text-[#1A1A1A] truncate">{a.name}</h3>
                <div className="text-xs text-[#0071C2] font-semibold mt-0.5">{a.role}</div>
                <span className="vv-chip mt-2 inline-flex">{a.specialty}</span>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#595959] leading-relaxed">{a.bio}</p>

            <div className="mt-4 flex items-center gap-2 text-xs text-[#595959]">
              <Languages size={12} />
              <span>{a.languages.join(" · ")}</span>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F0F0F0] space-y-2.5">
              <a
                href={`tel:${a.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2.5 text-sm text-[#1A1A1A] hover:text-[#003B95] group"
                data-testid={`agent-phone-${a._id}`}
              >
                <span className="w-8 h-8 rounded-full bg-[#EBF3FF] text-[#003B95] flex items-center justify-center group-hover:bg-[#003B95] group-hover:text-white transition">
                  <Phone size={14} />
                </span>
                <span className="font-medium">{a.phone}</span>
              </a>
              <a
                href={`mailto:${a.email}`}
                className="flex items-center gap-2.5 text-sm text-[#1A1A1A] hover:text-[#003B95] group break-all"
                data-testid={`agent-email-${a._id}`}
              >
                <span className="w-8 h-8 rounded-full bg-[#EBF3FF] text-[#003B95] flex items-center justify-center group-hover:bg-[#003B95] group-hover:text-white transition flex-shrink-0">
                  <Mail size={14} />
                </span>
                <span className="font-medium">{a.email}</span>
              </a>
              <a
                href={`https://wa.me/${a.phone.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-sm text-[#008234] hover:underline"
                data-testid={`agent-whatsapp-${a._id}`}
              >
                <span className="w-8 h-8 rounded-full bg-[#E7F6EC] text-[#008234] flex items-center justify-center">
                  <MessageCircle size={14} />
                </span>
                <span className="font-medium">Enviar WhatsApp</span>
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 pb-16">
        <div className="vv-card p-8 md:p-12 bg-[#003B95] text-white flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
          <div>
            <h2 className="font-['Outfit'] font-bold text-2xl md:text-3xl">Não sabe com quem falar?</h2>
            <p className="text-white/80 mt-2 max-w-xl">
              Diga-nos o que procura e ligamo-lo ao consultor certo em menos de 15 minutos.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/orcamento" className="vv-btn-primary">Pedir orçamento</a>
            <a
              href="https://wa.me/351910000000"
              target="_blank"
              rel="noreferrer"
              className="vv-btn-secondary bg-white !text-[#003B95] hover:!bg-[#EBF3FF]"
            >
              WhatsApp geral
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
