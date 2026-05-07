import React from "react";
import { Link } from "react-router-dom";
import { Plane, MapPin, Phone, Mail, Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#00224F] text-white mt-24" data-testid="site-footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-[#003B95]">
              <Plane size={18} className="-rotate-45" />
            </span>
            <div>
              <div className="font-['Outfit'] font-bold text-lg">VoyageViagens</div>
              <div className="text-xs tracking-widest uppercase text-white/60">Viagens com alma</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/70 leading-relaxed">
            Transformamos reservas em experiências completas. Confiança, suporte e identidade própria em cada viagem.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-wider text-white/60 mb-4">Agência</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/pacotes" className="hover:text-[#FFB700]">Pacotes de viagens</Link></li>
            <li><Link to="/empresas" className="hover:text-[#FFB700]">Viagens corporativas</Link></li>
            <li><Link to="/grupos" className="hover:text-[#FFB700]">Grupos organizados</Link></li>
            <li><Link to="/servicos" className="hover:text-[#FFB700]">Vistos & seguros</Link></li>
            <li><Link to="/equipa" className="hover:text-[#FFB700]">A nossa equipa</Link></li>
            <li><Link to="/orcamento" className="hover:text-[#FFB700]">Pedir orçamento</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-wider text-white/60 mb-4">Contactos</div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 text-[#FFB700]" /> Rua das Viagens 45, 1200-001 Lisboa</li>
            <li className="flex items-start gap-2"><Phone size={16} className="mt-0.5 text-[#FFB700]" /> +351 210 000 000</li>
            <li className="flex items-start gap-2"><MessageCircle size={16} className="mt-0.5 text-[#FFB700]" /> WhatsApp +351 910 000 000</li>
            <li className="flex items-start gap-2"><Mail size={16} className="mt-0.5 text-[#FFB700]" /> ola@voyageviagens.pt</li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-wider text-white/60 mb-4">Siga-nos</div>
          <div className="flex gap-3">
            <a aria-label="Instagram" href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FFB700] hover:text-[#003B95] flex items-center justify-center transition"><Instagram size={18} /></a>
            <a aria-label="Facebook" href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FFB700] hover:text-[#003B95] flex items-center justify-center transition"><Facebook size={18} /></a>
          </div>
          <div className="mt-6 text-xs text-white/60">
            RNAVT n.º VV-2026 · IVA incluído · Todos os direitos reservados.
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 text-xs text-white/60 flex flex-col md:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} VoyageViagens. Viagens completas, seguras e memoráveis.</span>
          <span>Termos · Privacidade · Cookies</span>
        </div>
      </div>
    </footer>
  );
}
