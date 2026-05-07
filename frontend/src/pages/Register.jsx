import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User as UserIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error("Palavra-passe mínima de 6 caracteres"); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success("Conta criada com sucesso");
      navigate("/minha-conta");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Não foi possível criar conta");
    } finally { setLoading(false); }
  };

  const googleLogin = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + "/dashboard";
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <main className="App min-h-[70vh] flex items-center" data-testid="register-page">
      <div className="max-w-md w-full mx-auto px-6 py-12">
        <h1 className="vv-section-title text-3xl">Crie a sua conta</h1>
        <p className="text-[#595959] mt-2">Acompanhe reservas, pedidos de orçamento e preferências de viagem.</p>

        <button onClick={googleLogin} className="mt-8 w-full vv-card p-3 flex items-center justify-center gap-3 hover:border-[#0071C2]" data-testid="google-register-btn">
          <img alt="Google" src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" />
          <span className="font-semibold text-sm">Continuar com Google</span>
        </button>
        <div className="flex items-center gap-3 my-6 text-xs text-[#595959]">
          <span className="flex-1 h-px bg-[#E5E5E5]" /> OU <span className="flex-1 h-px bg-[#E5E5E5]" />
        </div>

        <form onSubmit={submit} className="space-y-4" data-testid="register-form">
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-[#595959]">Nome</span>
            <div className="relative mt-2">
              <UserIcon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#595959]" />
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="vv-input pl-9" data-testid="register-name" />
            </div>
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-[#595959]">E-mail</span>
            <div className="relative mt-2">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#595959]" />
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="vv-input pl-9" data-testid="register-email" />
            </div>
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-[#595959]">Palavra-passe</span>
            <div className="relative mt-2">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#595959]" />
              <input type="password" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="vv-input pl-9" data-testid="register-password" />
            </div>
          </label>
          <button type="submit" disabled={loading} className="vv-btn-primary w-full flex items-center justify-center gap-2" data-testid="register-submit">
            {loading && <Loader2 size={16} className="animate-spin" />} Criar conta
          </button>
        </form>

        <p className="text-sm text-[#595959] mt-6 text-center">
          Já tem conta? <Link to="/login" className="text-[#003B95] font-semibold hover:underline">Entrar</Link>
        </p>
      </div>
    </main>
  );
}
