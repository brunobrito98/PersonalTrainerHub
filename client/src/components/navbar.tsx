import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center space-x-2 hover-elevate active-elevate-2 px-3 py-2 rounded-lg transition-all">
              <div className="text-2xl font-bold tracking-tight">
                <span className="text-primary">FIT</span>
                <span className={isScrolled ? "text-foreground" : "text-white"}>
                  PRO
                </span>
              </div>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => scrollToSection("home")}
              className="px-4 py-2 rounded-lg text-sm font-medium hover-elevate active-elevate-2 transition-all"
              data-testid="nav-link-home"
            >
              <span className={isScrolled ? "text-foreground" : "text-white"}>
                Início
              </span>
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="px-4 py-2 rounded-lg text-sm font-medium hover-elevate active-elevate-2 transition-all"
              data-testid="nav-link-services"
            >
              <span className={isScrolled ? "text-foreground" : "text-white"}>
                Serviços
              </span>
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className="px-4 py-2 rounded-lg text-sm font-medium hover-elevate active-elevate-2 transition-all"
              data-testid="nav-link-products"
            >
              <span className={isScrolled ? "text-foreground" : "text-white"}>
                Produtos
              </span>
            </button>
            <button
              onClick={() => scrollToSection("app")}
              className="px-4 py-2 rounded-lg text-sm font-medium hover-elevate active-elevate-2 transition-all"
              data-testid="nav-link-app"
            >
              <span className={isScrolled ? "text-foreground" : "text-white"}>
                App
              </span>
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-4 py-2 rounded-lg text-sm font-medium hover-elevate active-elevate-2 transition-all"
              data-testid="nav-link-contact"
            >
              <span className={isScrolled ? "text-foreground" : "text-white"}>
                Contato
              </span>
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link href="/admin">
              <Button
                variant="outline"
                size="default"
                className={
                  !isScrolled
                    ? "backdrop-blur-sm bg-white/20 border-white/30 text-white hover:bg-white/30"
                    : ""
                }
                data-testid="button-admin-login"
              >
                Admin
              </Button>
            </Link>
            <button
              onClick={() => scrollToSection("contact")}
              data-testid="button-cta-contact"
            >
              <Button variant="default" size="default">
                Agende Consultoria
              </Button>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover-elevate active-elevate-2 rounded-lg"
            data-testid="button-mobile-menu-toggle"
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-white"}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? "text-foreground" : "text-white"}`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-border">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left px-4 py-3 rounded-lg hover-elevate active-elevate-2"
              data-testid="mobile-nav-link-home"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="block w-full text-left px-4 py-3 rounded-lg hover-elevate active-elevate-2"
              data-testid="mobile-nav-link-services"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("products")}
              className="block w-full text-left px-4 py-3 rounded-lg hover-elevate active-elevate-2"
              data-testid="mobile-nav-link-products"
            >
              Produtos
            </button>
            <button
              onClick={() => scrollToSection("app")}
              className="block w-full text-left px-4 py-3 rounded-lg hover-elevate active-elevate-2"
              data-testid="mobile-nav-link-app"
            >
              App
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left px-4 py-3 rounded-lg hover-elevate active-elevate-2"
              data-testid="mobile-nav-link-contact"
            >
              Contato
            </button>
            <div className="pt-2 space-y-2">
              <Link href="/admin">
                <Button
                  variant="outline"
                  size="default"
                  className="w-full"
                  data-testid="mobile-button-admin-login"
                >
                  Admin
                </Button>
              </Link>
              <button
                onClick={() => scrollToSection("contact")}
                className="w-full"
                data-testid="mobile-button-cta-contact"
              >
                <Button variant="default" size="default" className="w-full">
                  Agende Consultoria
                </Button>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
