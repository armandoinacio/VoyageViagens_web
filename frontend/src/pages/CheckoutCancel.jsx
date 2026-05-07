import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

export default function CheckoutCancel() {
  return (
    <main className="App" data-testid="checkout-cancel-page">
      <div className="max-w-2xl mx-auto px-6 py-20 text-center">
        <AlertTriangle size={56} className="text-[#FFB700] mx-auto mb-6" />
        <h1 className="vv-section-title text-3xl">Pagamento cancelado</h1>
        <p className="text-[#595959] mt-3">Nenhum valor foi cobrado. Pode voltar ao pacote e tentar novamente a qualquer momento.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/pacotes" className="vv-btn-primary">Voltar aos pacotes</Link>
          <Link to="/" className="vv-btn-secondary">Ir para a página inicial</Link>
        </div>
      </div>
    </main>
  );
}
