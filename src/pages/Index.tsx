import { Header } from "@/components/Header";
import { LeadForm } from "@/components/LeadForm";
import { BenefitsSection } from "@/components/BenefitsSection";
import { TrustSection } from "@/components/TrustSection";
import { Footer } from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";

interface LeadFormData {
  Nombre: string;
  Email: string;
  Telefono: string;
  QueQuieresHacer: string;
  TipoInmueble: string;
  ZonaBarrio: string;
  Presupuesto: string;
  Plazo: string;
  ComoNosHasConocido: string;
  Mensaje: string;
}

const N8N_WEBHOOK_URL = "https://n8n.conectaia.cloud/webhook/b2f88f76-abce-482c-b24a-8562f0e8fa3b";

const Index = () => {
  const { toast } = useToast();

  const handleFormSubmit = async (data: LeadFormData) => {
    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Error al procesar la solicitud");
      }

      const result = await response.json();
      
      toast({
        title: "Solicitud enviada",
        description: "Hemos recibido tu información correctamente.",
      });

      return result;
    } catch (error) {
      console.error("Error submitting to n8n:", error);
      throw error;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-background via-background to-accent/30">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text content */}
            <div className="text-center lg:text-left animate-fade-in">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground leading-tight mb-6">
                Encuentra tu próxima vivienda con{" "}
                <span className="text-gradient">asesoramiento experto</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                Déjanos tus datos y un agente de InmoNova analizará tu caso y te
                propondrá las mejores opciones según tu perfil.
              </p>

              {/* Mobile: Show benefits preview */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Asesoramiento personalizado
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Análisis con IA
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Respuesta en 24h
                </span>
              </div>
            </div>

            {/* Right: Form */}
            <div id="contacto" className="animate-slide-up">
              <LeadForm onSubmit={handleFormSubmit} />
            </div>
          </div>
        </div>
      </section>

      <BenefitsSection />
      <TrustSection />
      <Footer />
    </div>
  );
};

export default Index;
