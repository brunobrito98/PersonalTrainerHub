import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Básico",
    price: "180",
    period: "mês",
    description: "Ideal para quem está começando",
    features: [
      "Treino em grupo 2x/semana",
      "Acesso ao app mobile",
      "Plano de treino básico",
      "Suporte via WhatsApp",
    ],
    recommended: false,
  },
  {
    name: "Intermediário",
    price: "350",
    period: "mês",
    description: "Para resultados acelerados",
    features: [
      "Personal training 3x/semana",
      "Acesso completo ao app",
      "Plano de treino personalizado",
      "Plano nutricional básico",
      "Avaliações mensais",
      "Suporte prioritário",
    ],
    recommended: true,
  },
  {
    name: "Premium",
    price: "650",
    period: "mês",
    description: "Transformação completa e garantida",
    features: [
      "Personal training 5x/semana",
      "Acesso VIP ao app",
      "Treino 100% personalizado",
      "Plano nutricional completo",
      "Avaliações semanais",
      "Consultoria online ilimitada",
      "Suporte 24/7",
      "Garantia de resultados",
    ],
    recommended: false,
  },
];

export function PricingSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Planos e Preços
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Escolha o plano ideal para sua jornada de transformação
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`overflow-hidden transition-all duration-300 flex flex-col ${
                plan.recommended
                  ? "border-primary shadow-xl scale-105 md:scale-110"
                  : "hover:shadow-xl"
              }`}
              data-testid={`card-pricing-${index}`}
            >
              <CardHeader className="p-6 pb-4">
                {plan.recommended && (
                  <div className="flex justify-center mb-4">
                    <Badge variant="default" className="gap-1">
                      <Zap className="w-3 h-3" />
                      Recomendado
                    </Badge>
                  </div>
                )}
                <h3 className="text-2xl font-bold text-center mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground text-center mb-4">
                  {plan.description}
                </p>
                <div className="text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-xl font-semibold">R$</span>
                    <span className="text-5xl font-bold tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6 pt-0 flex flex-col flex-1">
                {/* Features List */}
                <div className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-0.5 bg-primary/10 rounded-full p-1">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={scrollToContact}
                  data-testid={`button-pricing-cta-${index}`}
                  className="w-full"
                >
                  <Button
                    variant={plan.recommended ? "default" : "outline"}
                    className="w-full"
                    size="lg"
                  >
                    Escolher {plan.name}
                  </Button>
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Aceitamos pagamento via
          </p>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="px-4 py-2 bg-background rounded-lg border border-border">
              <span className="font-semibold">PayPal</span>
            </div>
            <div className="px-4 py-2 bg-background rounded-lg border border-border">
              <span className="font-semibold">Cartão de Crédito</span>
            </div>
            <div className="px-4 py-2 bg-background rounded-lg border border-border">
              <span className="font-semibold">PIX</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
