import { Sparkles, Filter, Clock } from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Asesoramiento con IA",
    description:
      "Analizamos tu perfil con inteligencia artificial para ofrecerte las mejores opciones.",
  },
  {
    icon: Filter,
    title: "Selección personalizada",
    description:
      "Filtramos inmuebles según tus necesidades específicas y presupuesto.",
  },
  {
    icon: Clock,
    title: "Respuesta rápida",
    description:
      "Un agente especializado te contactará en menos de 24 horas.",
  },
];

export function BenefitsSection() {
  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">
            ¿Por qué elegir InmoNova?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Combinamos tecnología avanzada con el trato humano para encontrar tu vivienda ideal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="benefit-card text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
