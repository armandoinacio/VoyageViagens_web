import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext";

export default function AuthCallback() {
  const navigate = useNavigate();
  const { setGoogleUser } = useAuth();
  const processed = useRef(false);

  useEffect(() => {
    if (processed.current) return;
    processed.current = true;
    const hash = window.location.hash || "";
    const m = hash.match(/session_id=([^&]+)/);
    if (!m) { navigate("/login"); return; }
    const sid = decodeURIComponent(m[1]);

    api.post("/auth/google/session", { session_id: sid })
      .then(({ data }) => {
        setGoogleUser(data.user);
        window.history.replaceState(null, "", "/minha-conta");
        navigate("/minha-conta", { replace: true });
      })
      .catch(() => { navigate("/login"); });
  }, [navigate, setGoogleUser]);

  return (
    <main className="App min-h-[60vh] flex items-center justify-center" data-testid="auth-callback-page">
      <div className="text-center">
        <Loader2 size={36} className="animate-spin text-[#003B95] mx-auto" />
        <p className="mt-4 text-[#595959]">A iniciar a sua sessão…</p>
      </div>
    </main>
  );
}
