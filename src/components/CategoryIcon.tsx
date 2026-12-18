import {
  Briefcase,
  FileText,
  House,
  MessageCircle,
  ShoppingBasket,
  Siren,
  Sparkles,
  Stethoscope,
  TrainFront,
  UtensilsCrossed,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  essencial: Sparkles,
  "medico-e-farmacia": Stethoscope,
  "mercado-e-compras": ShoppingBasket,
  restaurante: UtensilsCrossed,
  transporte: TrainFront,
  "aluguel-e-casa": House,
  trabalho: Briefcase,
  "reparticao-e-documentos": FileText,
  emergencia: Siren,
  "oficina-e-carro": Wrench,
};

export function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = icons[slug] ?? MessageCircle;
  return <Icon className={className} aria-hidden="true" />;
}
