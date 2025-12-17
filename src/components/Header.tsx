import { Building2 } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-heading font-bold text-foreground">
            InmoNova
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">
            Comprar
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Alquilar
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Invertir
          </a>
          <a href="#contacto" className="text-primary hover:text-primary/80 transition-colors">
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
}
