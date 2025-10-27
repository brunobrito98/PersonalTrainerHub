import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Video, Apple, Users, Loader2 } from "lucide-react";
import personalTrainingImg from "@assets/generated_images/Personal_training_service_image_023f4b13.png";
import onlineConsultationImg from "@assets/generated_images/Online_consultation_service_14efe454.png";
import nutritionImg from "@assets/generated_images/Nutrition_planning_service_5d73499d.png";
import groupTrainingImg from "@assets/generated_images/Group_training_service_31cf1004.png";
import type { Service } from "@shared/schema";

const serviceImages: Record<string, string> = {
  "Personal Training": personalTrainingImg,
  "Consultoria Online": onlineConsultationImg,
  "Plano Nutricional": nutritionImg,
  "Treino em Grupo": groupTrainingImg,
};

const serviceIcons: Record<string, any> = {
  "Personal Training": Dumbbell,
  "Consultoria Online": Video,
  "Plano Nutricional": Apple,
  "Treino em Grupo": Users,
};

export function ServicesSection() {
  const { data: services, isLoading, error } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <section id="services" className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Serviços Profissionais
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Escolha o plano ideal para transformar sua vida e alcançar seus
              objetivos fitness
            </p>
          </div>
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section id="services" className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <p className="text-muted-foreground">
              Erro ao carregar serviços. Tente novamente mais tarde.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const activeServices = services?.filter(s => s.isActive) || [];

  return (
    <section id="services" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Serviços Profissionais
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Escolha o plano ideal para transformar sua vida e alcançar seus
            objetivos fitness
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {activeServices.map((service, index) => {
            const Icon = serviceIcons[service.title] || Dumbbell;
            const image = serviceImages[service.title] || personalTrainingImg;
            
            return (
              <Card
                key={service.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 group"
                data-testid={`card-service-${index}`}
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                      R$ {service.price}/{service.duration.split(" ")[0]}
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-background/90 backdrop-blur-sm p-3 rounded-full">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  <button
                    onClick={scrollToContact}
                    data-testid={`button-service-cta-${index}`}
                    className="w-full"
                  >
                    <Button variant="default" className="w-full">
                      Quero Este Plano
                    </Button>
                  </button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Não encontrou o que procura? Entre em contato para um plano
            customizado
          </p>
          <button
            onClick={scrollToContact}
            data-testid="button-custom-plan-cta"
          >
            <Button variant="outline" size="lg">
              Solicitar Plano Personalizado
            </Button>
          </button>
        </div>
      </div>
    </section>
  );
}
