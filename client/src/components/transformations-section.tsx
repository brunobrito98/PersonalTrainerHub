import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Loader2 } from "lucide-react";
import transformationImg from "@assets/generated_images/Transformation_before_after_cbb42e9d.png";
import type { Testimonial } from "@shared/schema";

export function TransformationsSection() {
  const { data: testimonials, isLoading, error } = useQuery<Testimonial[]>({
    queryKey: ["/api/testimonials"],
  });

  // Loading state
  if (isLoading) {
    return (
      <section className="py-20 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Transformações Reais
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Conheça histórias inspiradoras de clientes que alcançaram seus
              objetivos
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
      <section className="py-20 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <p className="text-muted-foreground">
              Erro ao carregar depoimentos. Tente novamente mais tarde.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const activeTestimonials = testimonials?.filter(t => t.isActive) || [];

  return (
    <section className="py-20 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Transformações Reais
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Conheça histórias inspiradoras de clientes que alcançaram seus
            objetivos
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTestimonials.map((testimonial, index) => (
            <Card
              key={testimonial.id}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 group"
              data-testid={`card-testimonial-${index}`}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={testimonial.imageUrl || transformationImg}
                  alt={`Transformação de ${testimonial.clientName}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Overlay with transformation info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold inline-block">
                    {testimonial.transformation}
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Quote */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary mb-2" />
                  <p className="text-muted-foreground italic">
                    "{testimonial.quote}"
                  </p>
                </div>

                {/* Client Info */}
                <div>
                  <div className="font-semibold text-lg">
                    {testimonial.clientName}
                  </div>
                  {testimonial.clientAge && (
                    <div className="text-sm text-muted-foreground">
                      {testimonial.clientAge}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              -120kg
            </div>
            <div className="text-muted-foreground">
              Total Eliminado em 2024
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              95%
            </div>
            <div className="text-muted-foreground">Satisfação dos Clientes</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              6 meses
            </div>
            <div className="text-muted-foreground">Tempo Médio de Resultado</div>
          </div>
        </div>
      </div>
    </section>
  );
}
