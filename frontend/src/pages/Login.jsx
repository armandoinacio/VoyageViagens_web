import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Sessão iniciada");
      navigate("/minha-conta");
    } catch (err) {
      toast.error(err.response?.data?.detail || "Credenciais inválidas");
    } finally { setLoading(false); }
  };

  const googleLogin = () => {
    // REMINDER: DO NOT HARDCODE THE URL, OR ADD ANY FALLBACKS OR REDIRECT URLS, THIS BREAKS THE AUTH
    const redirectUrl = window.location.origin + "/dashboard";
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <main className="App min-h-[70vh] flex items-center" data-testid="login-page">
      <div className="max-w-md w-full mx-auto px-6 py-12">
        <h1 className="vv-section-title text-3xl">Bem-vindo de volta</h1>
        <p className="text-[#595959] mt-2">Inicie sessão para gerir as suas reservas e propostas.</p>

        <button onClick={googleLogin} className="mt-8 w-full vv-card p-3 flex items-center justify-center gap-3 hover:border-[#0071C2]" data-testid="google-login-btn">
          <img alt="Google" src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" />
          <span className="font-semibold text-sm">Continuar com Google</span>
        </button>

        <div className="flex items-center gap-3 my-6 text-xs text-[#595959]">
          <span className="flex-1 h-px bg-[#E5E5E5]" /> OU <span className="flex-1 h-px bg-[#E5E5E5]" />
        </div>

        <form onSubmit={submit} className="space-y-4" data-testid="login-form">
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-[#595959]">E-mail</span>
            <div className="relative mt-2">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#595959]" />
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="vv-input pl-9" data-testid="login-email" />
            </div>
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-[#595959]">Palavra-passe</span>
            <div className="relative mt-2">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#595959]" />
              <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="vv-input pl-9" data-testid="login-password" />
            </div>
          </label>
          <button type="submit" disabled={loading} className="vv-btn-primary w-full flex items-center justify-center gap-2" data-testid="login-submit">
            {loading && <Loader2 size={16} className="animate-spin" />} Entrar
          </button>
        </form>

        <p className="text-sm text-[#595959] mt-6 text-center">
          Ainda não tem conta? <Link to="/registo" className="text-[#003B95] font-semibold hover:underline">Criar conta</Link>
        </p>
      </div>
    </main>
  );
}
