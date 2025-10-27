import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_fitness_training_scene_5805fa2b.png";

export function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Dark Gradient Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Personal trainer helping client"
          className="w-full h-full object-cover"
        />
        {/* Dark wash gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center">
        {/* Social Proof Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 mb-8">
          <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
          <span className="text-sm font-medium text-white">
            Mais de 500 vidas transformadas
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          Transforme Seu Corpo,
          <br />
          <span className="text-primary">Transforme Sua Vida</span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-medium">
          Personal training profissional com resultados comprovados. Treinos
          personalizados, acompanhamento nutricional e suporte completo para
          atingir seus objetivos.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollToSection("contact")}
            data-testid="button-hero-cta-primary"
          >
            <Button
              size="lg"
              variant="default"
              className="text-lg px-8 py-6 group"
            >
              Agende Sua Consultoria
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </button>
          <button
            onClick={() => scrollToSection("app")}
            data-testid="button-hero-cta-secondary"
          >
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 backdrop-blur-sm bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <Play className="mr-2 w-5 h-5" />
              Conheça o App
            </Button>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-12 mt-20 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              500+
            </div>
            <div className="text-sm md:text-base text-white/80">
              Clientes Transformados
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              10+
            </div>
            <div className="text-sm md:text-base text-white/80">
              Anos de Experiência
            </div>
          </div>
          <div className="text-center col-span-2 md:col-span-1">
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              98%
            </div>
            <div className="text-sm md:text-base text-white/80">
              Taxa de Sucesso
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
