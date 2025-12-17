import { Users, Star, Shield } from "lucide-react";

const stats = [
  { value: "500+", label: "Clientes satisfechos", icon: Users },
  { value: "4.9", label: "Valoración media", icon: Star },
  { value: "100%", label: "Seguridad garantizada", icon: Shield },
];

export function TrustSection() {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container">
        <div className="text-center mb-10">
          <p className="text-lg text-muted-foreground">
            Más de <span className="font-semibold text-foreground">500 clientes</span> han confiado en InmoNova para encontrar su vivienda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-accent flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-accent-foreground" />
              </div>
              <p className="text-3xl font-heading font-bold text-foreground mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
