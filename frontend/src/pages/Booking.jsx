import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CreditCard, Shield, Loader2 } from "lucide-react";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";
import axios from "axios";
export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [pkg, setPkg] = useState(null);
  const [travelers, setTravelers] = useState(2);
  const [departureDate, setDepartureDate] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });
  const [submitting, setSubmitting] = useState(false);



  const getPackages = async () => {
    try {
      const response = await axios.get(`http://localhost:3001/api/v1/package/${id}`); // ajusta a URL
      setPkg(response.data);
      setDepartureDate(data.departureDates?.[0] || "");
    } catch (error) {
      console.error("Erro ao buscar agents:", error);
    }
  };
  
  useEffect(() => {
    getPackages();
  }, [pkg,id]);





  useEffect(() => {
    if (user) setForm((f) => ({ ...f, name: f.name || user.name, email: f.email || user.email }));
  }, [user]);

  if (!pkg) return <div className="max-w-7xl mx-auto px-6 py-20 text-center text-[#595959]">A carregar…</div>;

  const total = pkg.priceEur * travelers;

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    if (!form.name || !form.email || !form.phone) {
      toast.error("Preencha os dados de contacto");
      return;
    }
    setSubmitting(true);
    try {
      const bookingRes = await api.post("/bookings", {
        package_id: pkg.id,
        travelers,
        departure_date: departureDate,
        contact_name: form.name,
        contact_email: form.email,
        contact_phone: form.phone,
        notes: form.notes,
      });
      const booking_id = bookingRes.data.booking_id;

      const checkoutRes = await api.post("/payments/checkout", {
        booking_id,
        origin_url: window.location.origin,
      });
      window.location.href = checkoutRes.data.url;
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível iniciar o pagamento. Tente novamente.");
      setSubmitting(false);
    }
  };

  return (
    <main className="App" data-testid="booking-page">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10">
        <h1 className="vv-section-title text-3xl md:text-4xl">Confirmar reserva</h1>
        <p className="text-[#595959] mt-2">Preencha os dados dos viajantes e avance para o pagamento seguro.</p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
          <form onSubmit={submit} className="space-y-6" data-testid="booking-form">
            <div className="vv-card p-6">
              <h2 className="font-['Outfit'] text-lg font-semibold mb-4">Detalhes da viagem</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#595959]">Data de partida</span>
                  <select
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="vv-input mt-2"
                    data-testid="booking-date"
                    required
                  >
                    {pkg.departureDates.map((d) => (
                      <option key={d} value={d}>{new Date(d).toLocaleDateString("pt-PT", { day: "2-digit", month: "long", year: "numeric" })}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#595959]">Viajantes</span>
                  <input
                    type="number" min="1" max="20"
                    value={travelers}
                    onChange={(e) => setTravelers(Math.max(1, Number(e.target.value)))}
                    className="vv-input mt-2"
                    data-testid="booking-travelers"
                    required
                  />
                </label>
              </div>
            </div>

            <div className="vv-card p-6">
              <h2 className="font-['Outfit'] text-lg font-semibold mb-4">Dados de contacto</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#595959]">Nome completo</span>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="vv-input mt-2" data-testid="booking-name" required />
                </label>
                <label className="block">
                  <span className="text-xs uppercase tracking-wider text-[#595959]">E-mail</span>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="vv-input mt-2" data-testid="booking-email" required />
                </label>
                <label className="block md:col-span-2">
                  <span className="text-xs uppercase tracking-wider text-[#595959]">Telefone</span>
                  <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="vv-input mt-2" data-testid="booking-phone" required placeholder="+351…" />
                </label>
                <label className="block md:col-span-2">
                  <span className="text-xs uppercase tracking-wider text-[#595959]">Observações (opcional)</span>
                  <textarea rows="3" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="vv-input mt-2" data-testid="booking-notes" />
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="vv-btn-primary w-full flex items-center justify-center gap-2 text-base disabled:opacity-70"
              data-testid="booking-submit"
            >
              {submitting ? (<><Loader2 size={18} className="animate-spin" /> A iniciar pagamento…</>) : (<><CreditCard size={18} /> Avançar para pagamento seguro</>)}
            </button>
            <p className="text-xs text-[#595959] flex items-center justify-center gap-2">
              <Shield size={12} /> Pagamento seguro via Stripe · Cartão 4242 4242 4242 4242 (teste)
            </p>
          </form>

          <aside className="lg:sticky lg:top-20 h-fit">
            <div className="vv-card overflow-hidden">
              <img src={pkg.heroImage} alt={pkg.title} className="w-full aspect-[4/3] object-cover" />
              <div className="p-5">
                <div className="text-xs text-[#595959]">{pkg.destination}, {pkg.country}</div>
                <h3 className="font-['Outfit'] font-semibold text-lg mt-1">{pkg.title}</h3>
                <div className="mt-4 pt-4 border-t border-[#F0F0F0] space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-[#595959]">Preço por pessoa</span><span className="font-medium">€{pkg.priceEur.toLocaleString("pt-PT")}</span></div>
                  <div className="flex justify-between"><span className="text-[#595959]">Viajantes</span><span className="font-medium">{travelers}</span></div>
                  <div className="flex justify-between text-lg font-['Outfit'] font-bold text-[#003B95] pt-3 border-t border-[#F0F0F0]">
                    <span>Total</span><span data-testid="booking-total">€{total.toLocaleString("pt-PT")}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
