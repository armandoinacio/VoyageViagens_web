import React from "react";
import { Link } from "react-router-dom";
import { Star, MapPin, Clock } from "lucide-react";

const CATEGORY_LABEL = {
  familias: "Famílias",
  casais: "Casais",
  jovens: "Jovens",
  grupos: "Grupos",
  corporativo: "Corporativo",
  cruzeiros: "Cruzeiros",
  emigrantes: "Emigrantes",
};

export default function PackageCard({ pkg }) {
  return (
    <Link
      to={`/pacotes/${pkg.id}`}
      className="vv-card flex flex-col group"
      data-testid={`package-card-${pkg.id}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={pkg.heroImage}
          alt={pkg.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 vv-chip bg-white/90 backdrop-blur">
          {CATEGORY_LABEL[pkg.category] || pkg.category}
        </div>
        <div className="absolute top-3 right-3 vv-chip bg-[#FFB700]/95 text-[#1a1a1a]">
          <Star size={12} fill="#1a1a1a" /> {pkg.rating}
        </div>
      </div>
      <div className="p-5 flex flex-col gap-2">
        <div className="flex items-center gap-2 text-xs text-[#595959]">
          <MapPin size={12} /> {pkg.destination} · {pkg.country}
        </div>
        <h3 className="font-['Outfit'] text-lg font-semibold leading-snug text-[#1A1A1A]">{pkg.title}</h3>
        <p className="text-sm text-[#595959] line-clamp-2">{pkg.shortDesc}</p>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F0F0F0]">
          <div className="flex items-center gap-1 text-xs text-[#595959]">
            <Clock size={12} /> {pkg.durationDays} dias
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase tracking-wider text-[#595959]">desde</div>
            <div className="font-['Outfit'] text-xl font-bold text-[#003B95]">€{pkg.priceEur.toLocaleString("pt-PT")}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
