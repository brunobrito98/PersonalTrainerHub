import { Link } from "wouter";
import { SiInstagram, SiYoutube, SiFacebook } from "react-icons/si";
import { Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Column 1 - About */}
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-primary">FIT</span>
              <span>PRO</span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Personal training profissional com resultados comprovados.
              Transforme seu corpo e sua vida com acompanhamento especializado.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-background hover-elevate active-elevate-2 p-2 rounded-lg transition-all"
                data-testid="footer-social-instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-background hover-elevate active-elevate-2 p-2 rounded-lg transition-all"
                data-testid="footer-social-youtube"
              >
                <SiYoutube className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-background hover-elevate active-elevate-2 p-2 rounded-lg transition-all"
                data-testid="footer-social-facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2 - Services */}
          <div>
            <h4 className="font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-personal"
                >
                  Personal Training
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-online"
                >
                  Consultoria Online
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-nutrition"
                >
                  Plano Nutricional
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-group"
                >
                  Treino em Grupo
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 - Products */}
          <div>
            <h4 className="font-semibold mb-4">Produtos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("products")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-ebooks"
                >
                  E-books
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("products")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-courses"
                >
                  Cursos Online
                </button>
              </li>
              <li>
                <a
                  href="https://hotmart.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-hotmart"
                >
                  Loja Hotmart
                </a>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("app")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  data-testid="footer-link-app"
                >
                  App Mobile
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Rua do Fitness, 123 - Centro
                  <br />
                  São Paulo, SP
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <a
                  href="tel:+5511999999999"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                <a
                  href="mailto:contato@fitpro.com.br"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  contato@fitpro.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © {currentYear} FitPro. Todos os direitos reservados.
            </div>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy">
                <a className="text-muted-foreground hover:text-foreground transition-colors">
                  Política de Privacidade
                </a>
              </Link>
              <Link href="/terms">
                <a className="text-muted-foreground hover:text-foreground transition-colors">
                  Termos de Uso
                </a>
              </Link>
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <div className="text-xs text-muted-foreground px-3 py-1 bg-background rounded border border-border">
              CREF 000000-G/SP
            </div>
            <div className="text-xs text-muted-foreground px-3 py-1 bg-background rounded border border-border">
              Certificado NSCA
            </div>
            <div className="text-xs text-muted-foreground px-3 py-1 bg-background rounded border border-border">
              🔒 Pagamento Seguro
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
