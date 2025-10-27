import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Smartphone, 
  Calendar, 
  BarChart3, 
  MessageSquare, 
  Dumbbell,
  Apple as AppleIcon 
} from "lucide-react";
import { SiGoogleplay } from "react-icons/si";
import appMockup from "@assets/generated_images/Mobile_app_interface_mockup_06ece53e.png";

const features = [
  {
    icon: Calendar,
    title: "Agendamento",
    description: "Agende seus treinos e consultas",
  },
  {
    icon: Dumbbell,
    title: "Treinos",
    description: "Acesse seus planos personalizados",
  },
  {
    icon: BarChart3,
    title: "Progresso",
    description: "Acompanhe sua evolução",
  },
  {
    icon: MessageSquare,
    title: "Chat Direto",
    description: "Fale com seu personal trainer",
  },
];

export function AppSection() {
  return (
    <section id="app" className="py-20 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div>
            <Badge variant="secondary" className="mb-4">
              <Smartphone className="w-3 h-3 mr-1" />
              Disponível para iOS e Android
            </Badge>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Leve Seu Treino
              <br />
              <span className="text-primary">No Seu Bolso</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8">
              Nosso aplicativo móvel oferece tudo que você precisa para manter
              sua rotina de treinos e acompanhamento nutricional sempre à mão.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-app-store"
              >
                <Button
                  variant="default"
                  size="lg"
                  className="w-full sm:w-auto gap-2"
                >
                  <AppleIcon className="w-5 h-5" />
                  App Store
                </Button>
              </a>
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-play-store"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto gap-2"
                >
                  <SiGoogleplay className="w-5 h-5" />
                  Google Play
                </Button>
              </a>
            </div>

            {/* QR Code Section */}
            <div className="mt-8 p-6 bg-muted/50 rounded-xl">
              <p className="text-sm text-muted-foreground mb-3">
                Escaneie o QR Code para download rápido
              </p>
              <div className="bg-white p-4 rounded-lg inline-block border border-border">
                <div className="w-32 h-32 bg-muted flex items-center justify-center rounded">
                  <Smartphone className="w-12 h-12 text-muted-foreground" />
                </div>
              </div>
            </div>
          </div>

          {/* Right - App Mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
              
              {/* App Image */}
              <div className="relative">
                <img
                  src={appMockup}
                  alt="App mobile interface"
                  className="w-full max-w-md mx-auto drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              50k+
            </div>
            <div className="text-sm text-muted-foreground">Downloads</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              4.8
            </div>
            <div className="text-sm text-muted-foreground">
              Avaliação (App Store)
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              4.9
            </div>
            <div className="text-sm text-muted-foreground">
              Avaliação (Google Play)
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
              100%
            </div>
            <div className="text-sm text-muted-foreground">Gratuito</div>
          </div>
        </div>
      </div>
    </section>
  );
}
