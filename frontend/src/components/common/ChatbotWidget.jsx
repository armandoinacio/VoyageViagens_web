import React, { useEffect, useRef, useState } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import api from "../../lib/api";

const DEFAULT_INTRO = "Olá! Sou o consultor virtual da VoyageViagens. Diga-me para onde sonha ir, com quem viaja e em que altura — e eu trato do resto.";

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: "assistant", text: DEFAULT_INTRO }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => `s_${Math.random().toString(36).slice(2, 10)}_${Date.now()}`);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [messages, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setLoading(true);
    try {
      const { data } = await api.post("/chat", { session_id: sessionId, message: text });
      setMessages((m) => [...m, { role: "assistant", text: data.reply }]);
    } catch (e) {
      setMessages((m) => [...m, { role: "assistant", text: "Ups! Não consegui responder agora. Tente novamente em instantes ou fale connosco pelo WhatsApp." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          data-testid="chatbot-toggle"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-3 rounded-full shadow-xl bg-[#003B95] text-white hover:bg-[#00224F] transition"
          aria-label="Abrir consultor de viagens"
        >
          <Sparkles size={16} className="text-[#FFB700]" />
          <span className="hidden sm:inline font-semibold text-sm">Consultor VoyageViagens</span>
          <Bot size={18} className="sm:hidden" />
        </button>
      )}

      {open && (
        <div
          className="fixed bottom-5 right-5 z-50 w-[360px] max-w-[92vw] h-[520px] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-[#E5E5E5] flex flex-col overflow-hidden"
          data-testid="chatbot-panel"
        >
          <div className="flex items-center justify-between px-4 py-3 bg-[#003B95] text-white">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#FFB700] text-[#003B95] flex items-center justify-center">
                <Bot size={16} />
              </span>
              <div className="leading-tight">
                <div className="font-semibold text-sm">Consultor VoyageViagens</div>
                <div className="text-[11px] text-white/70">Online · responde em segundos</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} data-testid="chatbot-close" aria-label="Fechar"><X size={18} /></button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F5F8FD]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] text-sm leading-relaxed px-3.5 py-2.5 rounded-2xl whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#003B95] text-white rounded-br-sm"
                      : "bg-white border border-[#E5E5E5] text-[#1A1A1A] rounded-bl-sm"
                  }`}
                  data-testid={`chat-msg-${m.role}`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E5E5E5] rounded-2xl px-3.5 py-2.5 text-sm text-[#595959]">A escrever…</div>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); send(); }}
            className="p-3 border-t border-[#E5E5E5] bg-white flex items-center gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ex: quero ir para Paris com a família em maio"
              className="vv-input flex-1 !py-2"
              data-testid="chatbot-input"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="w-10 h-10 rounded-full bg-[#FFB700] text-[#003B95] flex items-center justify-center hover:bg-[#E5A400] disabled:opacity-60"
              data-testid="chatbot-send"
              aria-label="Enviar"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
