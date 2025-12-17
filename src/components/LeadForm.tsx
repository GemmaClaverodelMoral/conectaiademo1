import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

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

interface LeadResponse {
  ResumenIA?: string;
  [key: string]: unknown;
}

interface LeadFormProps {
  onSubmit: (data: LeadFormData) => Promise<LeadResponse>;
}

const initialFormData: LeadFormData = {
  Nombre: "",
  Email: "",
  Telefono: "",
  QueQuieresHacer: "",
  TipoInmueble: "",
  ZonaBarrio: "",
  Presupuesto: "",
  Plazo: "",
  ComoNosHasConocido: "",
  Mensaje: "",
};

export function LeadForm({ onSubmit }: LeadFormProps) {
  const [formData, setFormData] = useState<LeadFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [response, setResponse] = useState<LeadResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof LeadFormData, string>> = {};

    if (!formData.Nombre.trim()) newErrors.Nombre = "El nombre es obligatorio";
    if (!formData.Email.trim()) {
      newErrors.Email = "El email es obligatorio";
    } else if (!validateEmail(formData.Email)) {
      newErrors.Email = "El formato del email no es válido";
    }
    if (!formData.Telefono.trim()) newErrors.Telefono = "El teléfono es obligatorio";
    if (!formData.QueQuieresHacer) newErrors.QueQuieresHacer = "Selecciona una opción";
    if (!formData.TipoInmueble) newErrors.TipoInmueble = "Selecciona un tipo de inmueble";
    if (!formData.ZonaBarrio.trim()) newErrors.ZonaBarrio = "La zona es obligatoria";
    if (!formData.Presupuesto.trim()) newErrors.Presupuesto = "El presupuesto es obligatorio";
    if (!formData.Plazo) newErrors.Plazo = "Selecciona un plazo";
    if (!formData.Mensaje.trim()) newErrors.Mensaje = "El mensaje es obligatorio";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof LeadFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const result = await onSubmit(formData);
      setResponse(result);
      setSubmitStatus("success");
      setFormData(initialFormData);
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Ha ocurrido un problema al enviar tu solicitud. Inténtalo de nuevo en unos minutos."
      );
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === "success") {
    return (
      <div className="success-card animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-success-bg flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-success" />
        </div>
        <h3 className="text-2xl font-heading font-bold text-foreground mb-3">
          ¡Hemos recibido tu solicitud!
        </h3>
        <p className="text-muted-foreground mb-6">
          Uno de nuestros agentes revisará tu caso y se pondrá en contacto contigo muy pronto.
        </p>
        {response?.ResumenIA && (
          <div className="bg-accent rounded-lg p-4 text-left">
            <p className="text-sm font-medium text-accent-foreground mb-1">
              Resumen de tu solicitud:
            </p>
            <p className="text-sm text-muted-foreground">{response.ResumenIA}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="form-card space-y-5">
      <div className="text-center mb-6">
        <h3 className="text-xl font-heading font-bold text-foreground mb-1">
          Solicita asesoramiento
        </h3>
        <p className="text-sm text-muted-foreground">
          Completa el formulario y te contactamos
        </p>
      </div>

      {submitStatus === "error" && (
        <div className="flex items-start gap-3 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
          <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{errorMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nombre */}
        <div className="space-y-2">
          <Label htmlFor="nombre">
            Nombre completo <span className="text-destructive">*</span>
          </Label>
          <Input
            id="nombre"
            placeholder="Ej. Ana López"
            value={formData.Nombre}
            onChange={(e) => handleInputChange("Nombre", e.target.value)}
            className={errors.Nombre ? "border-destructive" : ""}
          />
          {errors.Nombre && (
            <p className="text-xs text-destructive">{errors.Nombre}</p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="ejemplo@correo.com"
            value={formData.Email}
            onChange={(e) => handleInputChange("Email", e.target.value)}
            className={errors.Email ? "border-destructive" : ""}
          />
          {errors.Email && (
            <p className="text-xs text-destructive">{errors.Email}</p>
          )}
        </div>

        {/* Telefono */}
        <div className="space-y-2">
          <Label htmlFor="telefono">
            Teléfono <span className="text-destructive">*</span>
          </Label>
          <Input
            id="telefono"
            type="tel"
            placeholder="Ej. +57 123 456 7890"
            value={formData.Telefono}
            onChange={(e) => handleInputChange("Telefono", e.target.value)}
            className={errors.Telefono ? "border-destructive" : ""}
          />
          {errors.Telefono && (
            <p className="text-xs text-destructive">{errors.Telefono}</p>
          )}
        </div>

        {/* QueQuieresHacer */}
        <div className="space-y-2">
          <Label>
            ¿Qué quieres hacer? <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.QueQuieresHacer}
            onValueChange={(value) => handleInputChange("QueQuieresHacer", value)}
          >
            <SelectTrigger className={errors.QueQuieresHacer ? "border-destructive" : ""}>
              <SelectValue placeholder="Selecciona una opción" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Comprar vivienda">Comprar vivienda</SelectItem>
              <SelectItem value="Arrendar vivienda">Alquilar vivienda</SelectItem>
              <SelectItem value="Invertir en inmuebles">Invertir en inmuebles</SelectItem>
              <SelectItem value="Otro">Otro</SelectItem>
            </SelectContent>
          </Select>
          {errors.QueQuieresHacer && (
            <p className="text-xs text-destructive">{errors.QueQuieresHacer}</p>
          )}
        </div>

        {/* TipoInmueble */}
        <div className="space-y-2">
          <Label>
            Tipo de inmueble <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.TipoInmueble}
            onValueChange={(value) => handleInputChange("TipoInmueble", value)}
          >
            <SelectTrigger className={errors.TipoInmueble ? "border-destructive" : ""}>
              <SelectValue placeholder="Selecciona tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Piso">Piso</SelectItem>
              <SelectItem value="Casa / chalet">Casa / chalet</SelectItem>
              <SelectItem value="Apartamento / estudio">Apartamento / estudio</SelectItem>
              <SelectItem value="Estudio">Estudio</SelectItem>
              <SelectItem value="Local comercial">Local comercial</SelectItem>
              <SelectItem value="Oficina">Oficina</SelectItem>
              <SelectItem value="Otro">Otro</SelectItem>
            </SelectContent>
          </Select>
          {errors.TipoInmueble && (
            <p className="text-xs text-destructive">{errors.TipoInmueble}</p>
          )}
        </div>

        {/* ZonaBarrio */}
        <div className="space-y-2">
          <Label htmlFor="zona">
            Zona o barrio de interés <span className="text-destructive">*</span>
          </Label>
          <Input
            id="zona"
            placeholder="Ej. Bogotá Norte..."
            value={formData.ZonaBarrio}
            onChange={(e) => handleInputChange("ZonaBarrio", e.target.value)}
            className={errors.ZonaBarrio ? "border-destructive" : ""}
          />
          {errors.ZonaBarrio && (
            <p className="text-xs text-destructive">{errors.ZonaBarrio}</p>
          )}
        </div>
      </div>

      {/* Presupuesto */}
      <div className="space-y-2">
        <Label htmlFor="presupuesto">
          Presupuesto aproximado <span className="text-destructive">*</span>
        </Label>
        <Input
          id="presupuesto"
          placeholder="Ej. 500.000.000 COP, hasta 500.000.000 COP, entre 400.000.000 y 550.000.000 COP"
          value={formData.Presupuesto}
          onChange={(e) => handleInputChange("Presupuesto", e.target.value)}
          className={errors.Presupuesto ? "border-destructive" : ""}
        />
        <p className="text-xs text-muted-foreground">
          Indica un rango o cantidad aproximada para ayudarnos a filtrar opciones
        </p>
        {errors.Presupuesto && (
          <p className="text-xs text-destructive">{errors.Presupuesto}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Plazo */}
        <div className="space-y-2">
          <Label>
            Plazo para cerrar la operación <span className="text-destructive">*</span>
          </Label>
          <Select
            value={formData.Plazo}
            onValueChange={(value) => handleInputChange("Plazo", value)}
          >
            <SelectTrigger className={errors.Plazo ? "border-destructive" : ""}>
              <SelectValue placeholder="Selecciona plazo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Lo antes posible (0–3 meses)">Lo antes posible (0–3 meses)</SelectItem>
              <SelectItem value="En 3–6 meses">En 3–6 meses</SelectItem>
              <SelectItem value="Más de 6 meses">Más de 6 meses</SelectItem>
              <SelectItem value="Solo estoy mirando opciones">Solo estoy mirando opciones</SelectItem>
            </SelectContent>
          </Select>
          {errors.Plazo && (
            <p className="text-xs text-destructive">{errors.Plazo}</p>
          )}
        </div>

        {/* ComoNosHasConocido */}
        <div className="space-y-2">
          <Label>¿Cómo nos has conocido?</Label>
          <Select
            value={formData.ComoNosHasConocido}
            onValueChange={(value) => handleInputChange("ComoNosHasConocido", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona una opción" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Google">Google</SelectItem>
              <SelectItem value="Redes sociales">Redes sociales</SelectItem>
              <SelectItem value="Portal inmobiliario">Portal inmobiliario</SelectItem>
              <SelectItem value="Recomendación">Recomendación</SelectItem>
              <SelectItem value="Otro">Otro</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Mensaje */}
      <div className="space-y-2">
        <Label htmlFor="mensaje">
          Cuéntanos qué estás buscando <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="mensaje"
          placeholder="Ej. Busco apartamento de 3 habitaciones en Bogotá norte, con garaje, presupuesto máximo 450.000.000 COP, para mudarme antes de junio."
          value={formData.Mensaje}
          onChange={(e) => handleInputChange("Mensaje", e.target.value)}
          className={`min-h-[120px] ${errors.Mensaje ? "border-destructive" : ""}`}
        />
        <p className="text-xs text-muted-foreground">
          Cuantos más detalles nos des, mejor podremos ayudarte
        </p>
        {errors.Mensaje && (
          <p className="text-xs text-destructive">{errors.Mensaje}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full h-12 text-base font-semibold"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Procesando tu solicitud...
          </>
        ) : (
          "Quiero que me contacten"
        )}
      </Button>

      <p className="text-xs text-center text-muted-foreground">
        Al enviar este formulario, aceptas nuestra{" "}
        <a href="#" className="underline hover:text-foreground">
          política de privacidad
        </a>
      </p>
    </form>
  );
}
