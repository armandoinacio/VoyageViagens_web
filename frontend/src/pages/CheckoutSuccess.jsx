import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import api from "../lib/api";

export default function CheckoutSuccess() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const [status, setStatus] = useState("polling");
  const [info, setInfo] = useState(null);
  const pollCount = useRef(0);

  useEffect(() => {
    if (!sessionId) { setStatus("error"); return; }
    let cancel = false;
    const poll = async () => {
      if (cancel) return;
      if (pollCount.current >= 10) {
        setStatus("timeout"); return;
      }
      pollCount.current += 1;
      try {
        const { data } = await api.get(`/payments/status/${sessionId}`);
        setInfo(data);
        if (data.payment_status === "paid") { setStatus("paid"); return; }
        if (data.status === "expired") { setStatus("expired"); return; }
      } catch {}
      setTimeout(poll, 2000);
    };
    poll();
    return () => { cancel = true; };
  }, [sessionId]);

  return (
    <main className="App" data-testid="checkout-success-page">
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        {status === "polling" && (
          <>
            <Loader2 size={48} className="animate-spin text-[#003B95] mx-auto mb-6" />
            <h1 className="vv-section-title text-3xl">A confirmar o seu pagamento…</h1>
            <p className="text-[#595959] mt-3">Não feche esta página. Isto leva apenas alguns segundos.</p>
          </>
        )}
        {status === "paid" && (
          <>
            <CheckCircle2 size={64} className="text-[#008234] mx-auto mb-6" />
            <h1 className="vv-section-title text-3xl" data-testid="payment-success-title">Reserva confirmada! 🎉</h1>
            <p className="text-[#595959] mt-3">Pagamento recebido com sucesso. Enviámos a confirmação para o seu e-mail. O seu consultor entrará em contacto dentro de 24h.</p>
            {info && (
              <div className="mt-6 p-5 rounded-xl bg-[#EBF3FF] text-sm text-[#003B95] inline-block">
                Total: <strong>€{((info.amount_total || 0) / 100).toLocaleString("pt-PT")}</strong> {info.currency?.toUpperCase()}
              </div>
            )}
            <div className="mt-8 flex justify-center gap-3">
              <Link to="/minha-conta" className="vv-btn-primary" data-testid="success-go-account">Ver minhas reservas</Link>
              <Link to="/pacotes" className="vv-btn-secondary">Explorar mais</Link>
            </div>
          </>
        )}
        {(status === "expired" || status === "timeout" || status === "error") && (
          <>
            <XCircle size={64} className="text-[#D4111E] mx-auto mb-6" />
            <h1 className="vv-section-title text-3xl">Não foi possível confirmar o pagamento</h1>
            <p className="text-[#595959] mt-3">Se o valor foi cobrado, contacte-nos e resolvemos imediatamente.</p>
            <div className="mt-8 flex justify-center gap-3">
              <Link to="/pacotes" className="vv-btn-primary">Tentar novamente</Link>
              <a href="https://wa.me/351910000000" target="_blank" rel="noreferrer" className="vv-btn-secondary">Falar connosco</a>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
