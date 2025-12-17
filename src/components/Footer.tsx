import { Building2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary" />
            <span className="font-heading font-semibold text-foreground">ConectaAI - DEMO Inmobiliaria</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Aviso legal
            </a>
            <span className="hidden md:inline">•</span>
            <a href="#" className="hover:text-foreground transition-colors">
              Política de privacidad
            </a>
            <span className="hidden md:inline">•</span>
            <a href="#" className="hover:text-foreground transition-colors">
              Protección de datos
            </a>
          </div>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ConectaAI - DEMO Inmobiliaria
          </p>
        </div>
      </div>
    </footer>
  );
}
