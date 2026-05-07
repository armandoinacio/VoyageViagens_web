import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import axios from "axios";
import PackageCard from "../components/common/PackageCard";

const CATS = [
  { id: "", label: "Todas" },
  { id: "familias", label: "Famílias" },
  { id: "casais", label: "Casais" },
  { id: "jovens", label: "Jovens" },
  { id: "grupos", label: "Grupos" },
  { id: "corporativo", label: "Corporativo" },
  { id: "cruzeiros", label: "Cruzeiros" },
  { id: "emigrantes", label: "Emigrantes" },
];

export default function Packages() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  const [maxPrice, setMaxPrice] = useState(Number(params.get("max_price")) || 5000);
  const [minDuration, setMinDuration] = useState(Number(params.get("min_duration")) || 0);

  const cat = params.get("category") || "";
  const dest = params.get("destination") || "";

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
  }, []);

  // -------------------------
  // GET PACKAGES
  // -------------------------
  const getPackages = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3001/api/v1/package/all");
      setItems(res.data);
    } catch (err) {
      console.error("Erro ao buscar packages:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPackages();
  }, []);

  // -------------------------
  // FILTERS (FRONTEND)
  // -------------------------
  const filteredItems = useMemo(() => {
    return items.filter((p) => {
      const matchCategory = cat ? p.category === cat : true;
  
      const matchDestination = dest
        ? p.destination.toLowerCase().includes(dest.toLowerCase())
        : true;
  
      const matchTitle = search
        ? p.title.toLowerCase().includes(search.toLowerCase())
        : true;
  
      const matchPrice = maxPrice ? p.priceEur <= maxPrice : true;
  
      const matchDuration = minDuration
        ? p.durationDays >= minDuration
        : true;
  
      return (
        matchCategory &&
        matchDestination &&
        matchTitle &&
        matchPrice &&
        matchDuration
      );
    });
  }, [items, cat, dest, search, maxPrice, minDuration]);

  // -------------------------
  // URL FILTER HELPERS
  // -------------------------
  const setCategory = (id) => {
    const p = new URLSearchParams(params);
    if (id) p.set("category", id);
    else p.delete("category");
    setParams(p);
  };

  const setDestination = (v) => {
    const p = new URLSearchParams(params);
    if (v) p.set("destination", v);
    else p.delete("destination");
    setParams(p);
  };

  const title = useMemo(() => {
    if (cat) return `Pacotes para ${cat}`;
    if (dest) return `Resultados para "${dest}"`;
    return "Todos os pacotes";
  }, [cat, dest]);

  // -------------------------
  // UI
  // -------------------------
  return (
    <main className="App" data-testid="packages-page">

      {/* HEADER */}
      <section className="bg-[#EBF3FF] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 md:py-14">

          <div className="text-xs uppercase tracking-widest text-[#0071C2] font-semibold">
            Catálogo
          </div>

          <h1 className="text-3xl md:text-5xl mt-2 font-bold">
            {title}
          </h1>

          <p className="text-[#595959] mt-3 max-w-2xl">
            Explore os nossos pacotes cuidadosamente selecionados.
          </p>

          {/* CATEGORIES */}
          <div className="mt-6 flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button
                key={c.id || "all"}
                onClick={() => setCategory(c.id)}
                className={`px-4 py-2 rounded-full text-sm border ${
                  (cat || "") === c.id
                    ? "bg-[#003B95] text-white"
                    : "bg-white"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">

        {/* FILTERS */}
        <aside className="space-y-6 bg-white p-5 border rounded-2xl">

          <div className="flex items-center gap-2 font-semibold">
            <SlidersHorizontal size={16} />
            Filtros
          </div>

          {/* DESTINATION */}
          <div>
  <label className="text-xs">Destino</label>
  <input
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Ex: Paris, Dubai..."
    className="border p-2 w-full mt-1"
  />
</div>

          {/* PRICE */}
          <div>
            <label className="text-xs">
              Preço máximo: €{maxPrice}
            </label>
            <input
              type="range"
              min="0"
              max="5000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* DURATION */}
          <div>
            <label className="text-xs">
              Duração mínima: {minDuration} dias
            </label>
            <input
              type="range"
              min="0"
              max="15"
              value={minDuration}
              onChange={(e) => setMinDuration(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* CLEAR */}
          <button
            onClick={() => {
              setMaxPrice(5000);
              setMinDuration(0);
              setParams({});
            }}
            className="text-sm text-blue-600"
          >
            Limpar filtros
          </button>

        </aside>

        {/* RESULTS */}
        <div>

          <div className="mb-4 text-sm text-gray-500">
            {loading
              ? "A carregar..."
              : `${filteredItems.length} pacotes encontrados`}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredItems.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>

          {!loading && filteredItems.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              Nenhum pacote encontrado.
            </div>
          )}

        </div>

      </section>
    </main>
  );
}