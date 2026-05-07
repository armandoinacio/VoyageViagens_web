import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Calendar, Users, Wallet, CheckCircle2, Clock, Plane } from "lucide-react";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext";

const STATUS = {
  pending_payment: { label: "Aguarda pagamento", color: "bg-amber-100 text-amber-800" },
  confirmed: { label: "Confirmada", color: "bg-green-100 text-green-800" },
  cancelled: { label: "Cancelada", color: "bg-red-100 text-red-800" },
};

export default function MyAccount() {
  const { user, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (authLoading) return;
    if (!user) { navigate("/login"); return; }
    api.get("/bookings/me").then(({ data }) => setBookings(data)).finally(() => setLoading(false));
  }, [user, authLoading, navigate]);

  if (authLoading || !user) return <div className="max-w-7xl mx-auto px-6 py-20 text-center text-[#595959]">A carregar…</div>;

  return (
    <main className="App" data-testid="my-account-page">
      <section className="bg-[#EBF3FF] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
          <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">Área de cliente</div>
          <h1 className="vv-section-title text-3xl md:text-4xl mt-2">Olá, {user.name.split(" ")[0]} 👋</h1>
          <p className="text-[#595959] mt-2">Aqui pode consultar as suas reservas e histórico.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <h2 className="font-['Outfit'] text-2xl font-semibold mb-6">Minhas reservas</h2>

        {loading ? (
          <div className="text-[#595959]">A carregar…</div>
        ) : bookings.length === 0 ? (
          <div className="vv-card p-10 text-center" data-testid="no-bookings">
            <Plane size={40} className="mx-auto text-[#003B95]" />
            <div className="mt-4 font-['Outfit'] font-semibold text-xl">Ainda não tem reservas</div>
            <p className="text-[#595959] mt-1">Explore o catálogo e comece a sua próxima aventura.</p>
            <Link to="/pacotes" className="vv-btn-primary inline-block mt-6">Explorar pacotes</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="bookings-list">
            {bookings.map((b) => {
              const st = STATUS[b.status] || { label: b.status, color: "bg-gray-100 text-gray-800" };
              return (
                <div key={b.booking_id} className="vv-card p-6" data-testid={`booking-${b.booking_id}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#595959]">#{b.booking_id}</div>
                      <div className="font-['Outfit'] font-semibold text-lg">{b.package_title}</div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${st.color}`}>{st.label}</span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2 text-[#595959]"><Calendar size={14} /> {b.departure_date ? new Date(b.departure_date).toLocaleDateString("pt-PT") : "—"}</div>
                    <div className="flex items-center gap-2 text-[#595959]"><Users size={14} /> {b.travelers} viajantes</div>
                    <div className="flex items-center gap-2 text-[#595959]"><Wallet size={14} /> €{(b.total_eur || 0).toLocaleString("pt-PT")}</div>
                    <div className="flex items-center gap-2 text-[#595959]">
                      {b.payment_status === "paid" ? <><CheckCircle2 size={14} className="text-[#008234]" /> Pago</> : <><Clock size={14} /> Em aberto</>}
                    </div>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F0F0F0] flex gap-3">
                    <Link to={`/pacotes/${b.package_id}`} className="text-sm font-semibold text-[#003B95] hover:underline">Ver pacote →</Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
