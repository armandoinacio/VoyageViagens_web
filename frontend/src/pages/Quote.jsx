import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import api from "../lib/api";
import { toast } from "sonner";
import axios from "axios";


export default function Quote() {
  const [categories, setCategories] = useState([]);
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    name: "", email: "", phone: "", destination: params.get("destino") || "",
    travel_date: "", travelers: 2, budget: "", message: "", segment: "familia",
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);


  // -------------------------
  // GET CATEGORIES
  // -------------------------
  const getCategories = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/v1/category/all");
      setCategories(res.data);
    } catch (err) {
      console.error("Erro ao buscar categorias:", err);
    }
  };

  useEffect(() => {
    getCategories();
  }, [categories]);













  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.destination || !form.message) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }
    setSubmitting(true);
    try {
      const res =await axios.post("http://localhost:3001/api/v1/budget/new",
        {
          name: form.name,
          email: form.email,
          phone: form.phone,
          destination: form.destination,
          travel_date: form.travel_date,
          travelers: Number(form.travelers),
          budget: form.budget,
          message: form.message,
          segment: form.segment,
        }
      );
       setDone(true);
      toast.success("Pedido recebido! Entraremos em contacto em breve.");
    } catch {
      toast.error("Não foi possível enviar. Tente novamente.");
    } finally { setSubmitting(false); }
  };

  return (
    <main className="App" data-testid="quote-page">
      <section className="bg-[#EBF3FF] border-b border-[#E5E5E5]">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 py-14">
          <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">Orçamento personalizado</div>
          <h1 className="vv-section-title text-3xl md:text-5xl mt-2">Desenhamos a sua viagem de raiz.</h1>
          <p className="text-[#595959] mt-3 max-w-2xl">Conte-nos o que tem em mente — destino, datas, orçamento, quem viaja — e recebe uma proposta personalizada em menos de 24h.</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 py-10 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
        {done ? (
          <div className="vv-card p-10 text-center">
            <CheckCircle2 size={56} className="text-[#008234] mx-auto mb-4" />
            <h2 className="vv-section-title text-2xl">Pedido recebido!</h2>
            <p className="text-[#595959] mt-2">Um consultor dedicado entrará em contacto em menos de 24h. Também pode falar connosco pelo WhatsApp agora mesmo.</p>
            <div className="mt-6 flex justify-center gap-3">
              <a href="https://wa.me/351910000000" target="_blank" rel="noreferrer" className="vv-btn-primary">Falar pelo WhatsApp</a>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="vv-card p-6 md:p-8 space-y-5" data-testid="quote-form">
            <div>
              <label className="text-xs uppercase tracking-wider text-[#595959]">Segmento</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {categories.map((s) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => setForm({ ...form, segment: s.id })}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border transition ${
                      form.segment === s.id ? "bg-[#003B95] text-white border-[#003B95]" : "bg-white text-[#1A1A1A] border-[#E5E5E5]"
                    }`}
                    data-testid={`segment-${s.id}`}
                  >{s.label}</button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-xs uppercase tracking-wider text-[#595959]">Nome*</span>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="vv-input mt-2" required data-testid="quote-name" />
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-wider text-[#595959]">E-mail*</span>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="vv-input mt-2" required data-testid="quote-email" />
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-wider text-[#595959]">Telefone*</span>
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="vv-input mt-2" required data-testid="quote-phone" />
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-wider text-[#595959]">Destino desejado*</span>
                <input value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} className="vv-input mt-2" placeholder="Ex: Tailândia em agosto" required data-testid="quote-destination" />
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-wider text-[#595959]">Data prevista</span>
                <input type="date" value={form.travel_date} onChange={(e) => setForm({ ...form, travel_date: e.target.value })} className="vv-input mt-2" data-testid="quote-date" />
              </label>
              <label className="block">
                <span className="text-xs uppercase tracking-wider text-[#595959]">Viajantes</span>
                <input type="number" min="1" max="60" value={form.travelers} onChange={(e) => setForm({ ...form, travelers: e.target.value })} className="vv-input mt-2" data-testid="quote-travelers" />
              </label>
              <label className="block md:col-span-2">
                <span className="text-xs uppercase tracking-wider text-[#595959]">Orçamento indicativo (opcional)</span>
                <input value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} className="vv-input mt-2" placeholder="Ex: €1.500 por pessoa" data-testid="quote-budget" />
              </label>
              <label className="block md:col-span-2">
                <span className="text-xs uppercase tracking-wider text-[#595959]">O que procura?*</span>
                <textarea rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="vv-input mt-2" placeholder="Tipo de alojamento, experiências, preferências…" required data-testid="quote-message" />
              </label>
            </div>

            <button type="submit" disabled={submitting} className="vv-btn-primary w-full flex items-center justify-center gap-2" data-testid="quote-submit">
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Enviar pedido
            </button>
          </form>
        )}

        <aside className="space-y-4 h-fit">
          <div className="vv-card p-5">
            <div className="font-['Outfit'] font-semibold">Em que o ajudamos?</div>
            <ul className="mt-3 space-y-2 text-sm text-[#1A1A1A]">
              <li>✓ Proposta em &lt; 24h</li>
              <li>✓ Consultor dedicado</li>
              <li>✓ Ajustes ilimitados</li>
              <li>✓ Sem compromisso</li>
            </ul>
          </div>
          <a href="https://wa.me/351910000000" target="_blank" rel="noreferrer" className="vv-card p-5 block hover:border-[#0071C2]">
            <div className="font-['Outfit'] font-semibold">Prefere falar?</div>
            <div className="text-sm text-[#595959] mt-1">WhatsApp +351 910 000 000</div>
            <div className="text-sm text-[#595959]">Lisboa · 10h–19h</div>
          </a>
        </aside>
      </div>
    </main>
  );
}
