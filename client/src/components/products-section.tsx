import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Video as VideoIcon, FileText, ExternalLink, Loader2 } from "lucide-react";
import ebookCover from "@assets/generated_images/E-book_training_guide_cover_de940b83.png";
import type { DigitalProduct } from "@shared/schema";

const productIcons: Record<string, any> = {
  ebook: BookOpen,
  course: VideoIcon,
  plan: FileText,
};

export function ProductsSection() {
  const { data: products, isLoading, error } = useQuery<DigitalProduct[]>({
    queryKey: ["/api/products"],
  });

  // Loading state
  if (isLoading) {
    return (
      <section id="products" className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Produtos Digitais
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              E-books e cursos desenvolvidos para acelerar sua transformação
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
      <section id="products" className="py-20 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <p className="text-muted-foreground">
              Erro ao carregar produtos. Tente novamente mais tarde.
            </p>
          </div>
        </div>
      </section>
    );
  }

  const activeProducts = products?.filter(p => p.isActive) || [];

  return (
    <section id="products" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Produtos Digitais
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            E-books e cursos desenvolvidos para acelerar sua transformação
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {activeProducts.map((product, index) => {
            const Icon = productIcons[product.type] || BookOpen;
            const typeLabels: Record<string, string> = {
              ebook: "E-book",
              course: "Curso Online",
              plan: "Plano",
            };

            return (
              <Card
                key={product.id}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col"
                data-testid={`card-product-${index}`}
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden bg-muted">
                  <img
                    src={product.coverImageUrl || ebookCover}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {index === 0 && (
                    <div className="absolute top-4 right-4">
                      <Badge variant="default" className="bg-primary">
                        Mais Vendido
                      </Badge>
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary">{typeLabels[product.type]}</Badge>
                  </div>
                </div>

                <CardContent className="p-6 flex flex-col flex-1">
                  {/* Icon */}
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-semibold mb-3">
                    {product.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Price & CTA */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-3xl font-bold text-primary">
                        R$ {product.price}
                      </div>
                    </div>
                    <a
                      href={product.hotmartUrl || "https://hotmart.com"}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`button-buy-product-${index}`}
                    >
                      <Button variant="default" className="w-full group">
                        Comprar Agora
                        <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Hotmart Link */}
        <div className="text-center p-8 rounded-xl bg-muted/50">
          <h3 className="text-2xl font-semibold mb-3">
            Mais Produtos na Hotmart
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Acesse nossa loja completa na Hotmart e descubra todos os produtos
            exclusivos disponíveis
          </p>
          <a
            href="https://hotmart.com/profile"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-hotmart-store"
          >
            <Button variant="outline" size="lg" className="group">
              Visitar Loja Hotmart
              <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}
