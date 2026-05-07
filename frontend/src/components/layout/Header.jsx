import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Plane, Menu, X, User, LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const NAV = [
  { to: "/pacotes", label: "Pacotes" },
  { to: "/empresas", label: "Empresas" },
  { to: "/grupos", label: "Grupos" },
  { to: "/servicos", label: "Serviços" },
  { to: "/equipa", label: "A Equipa" },
  { to: "/orcamento", label: "Pedir Orçamento" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-[#E5E5E5]"
      data-testid="site-header"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group" data-testid="brand-link">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#003B95] text-white">
            <Plane size={18} className="-rotate-45" />
          </span>
          <div className="leading-tight">
            <div className="font-['Outfit'] font-bold text-[#003B95] tracking-tight">VoyageViagens</div>
            <div className="text-[10px] uppercase tracking-widest text-[#595959]">Viagens com alma</div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              data-testid={`nav-${n.to.slice(1)}`}
              className={({ isActive }) =>
                `px-3 py-2 rounded-full text-sm font-medium transition ${
                  isActive ? "bg-[#EBF3FF] text-[#003B95]" : "text-[#1A1A1A] hover:bg-[#F5F5F5]"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          {user ? (
            <>
              <Link
                to="/minha-conta"
                className="flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium hover:bg-[#F5F5F5]"
                data-testid="my-account-link"
              >
                <User size={16} /> {user.name.split(" ")[0]}
              </Link>
              <button
                onClick={async () => { await logout(); navigate("/"); }}
                className="p-2 rounded-full hover:bg-[#F5F5F5]"
                data-testid="logout-btn"
                aria-label="Sair"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-4 py-2 text-sm font-semibold text-[#003B95] hover:underline" data-testid="nav-login">
                Entrar
              </Link>
              <Link to="/registo" className="vv-btn-primary text-sm" data-testid="nav-register">
                Criar conta
              </Link>
            </>
          )}
        </div>

        <button
          className="lg:hidden p-2 rounded-md hover:bg-[#F5F5F5]"
          onClick={() => setOpen(!open)}
          data-testid="mobile-menu-toggle"
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[#E5E5E5] bg-white" data-testid="mobile-menu">
          <div className="px-6 py-4 flex flex-col gap-2">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-lg text-sm font-medium ${
                    isActive ? "bg-[#EBF3FF] text-[#003B95]" : "text-[#1A1A1A]"
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <div className="h-px bg-[#E5E5E5] my-2" />
            {user ? (
              <>
                <Link to="/minha-conta" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm font-medium">Minha conta</Link>
                <button
                  className="px-3 py-2 rounded-lg text-sm font-medium text-left"
                  onClick={async () => { await logout(); setOpen(false); navigate("/"); }}
                >Sair</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg text-sm font-medium">Entrar</Link>
                <Link to="/registo" onClick={() => setOpen(false)} className="vv-btn-primary text-sm text-center">Criar conta</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
