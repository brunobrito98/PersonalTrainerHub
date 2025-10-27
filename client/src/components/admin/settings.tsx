import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Save, Key, Link as LinkIcon } from "lucide-react";

export function AdminSettings() {
  const { toast } = useToast();
  const [paymentSettings, setPaymentSettings] = useState({
    paypalClientId: "",
    paypalClientSecret: "",
  });
  const [appLinks, setAppLinks] = useState({
    appStoreUrl: "https://apps.apple.com",
    playStoreUrl: "https://play.google.com",
    hotmartProfileUrl: "https://hotmart.com/profile",
  });
  const [contactInfo, setContactInfo] = useState({
    phone: "(11) 99999-9999",
    email: "contato@fitpro.com.br",
    whatsapp: "5511999999999",
    address: "Rua do Fitness, 123 - Centro, São Paulo, SP",
  });

  const handleSavePayment = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Configurações salvas!",
      description: "Suas configurações de pagamento foram atualizadas.",
    });
  };

  const handleSaveLinks = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Links atualizados!",
      description: "Os links do aplicativo foram salvos com sucesso.",
    });
  };

  const handleSaveContact = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Informações atualizadas!",
      description: "As informações de contato foram salvas.",
    });
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold mb-2">Configurações</h1>
        <p className="text-muted-foreground">
          Gerencie as configurações do seu site
        </p>
      </div>

      {/* Payment Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="w-5 h-5 text-primary" />
            Configurações de Pagamento (PayPal)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSavePayment} className="space-y-4">
            <div>
              <Label htmlFor="paypal-client-id">PayPal Client ID</Label>
              <Input
                id="paypal-client-id"
                type="text"
                value={paymentSettings.paypalClientId}
                onChange={(e) =>
                  setPaymentSettings({
                    ...paymentSettings,
                    paypalClientId: e.target.value,
                  })
                }
                placeholder="Seu PayPal Client ID"
                data-testid="input-paypal-client-id"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Obtenha em: https://developer.paypal.com/dashboard/
              </p>
            </div>
            <div>
              <Label htmlFor="paypal-client-secret">PayPal Client Secret</Label>
              <Input
                id="paypal-client-secret"
                type="password"
                value={paymentSettings.paypalClientSecret}
                onChange={(e) =>
                  setPaymentSettings({
                    ...paymentSettings,
                    paypalClientSecret: e.target.value,
                  })
                }
                placeholder="Seu PayPal Client Secret"
                data-testid="input-paypal-client-secret"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Mantenha esta informação segura e nunca compartilhe
              </p>
            </div>
            <Button type="submit" data-testid="button-save-payment">
              <Save className="w-4 h-4 mr-2" />
              Salvar Configurações de Pagamento
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* App Links */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LinkIcon className="w-5 h-5 text-primary" />
            Links do Aplicativo e Hotmart
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveLinks} className="space-y-4">
            <div>
              <Label htmlFor="app-store-url">Link da App Store</Label>
              <Input
                id="app-store-url"
                type="url"
                value={appLinks.appStoreUrl}
                onChange={(e) =>
                  setAppLinks({ ...appLinks, appStoreUrl: e.target.value })
                }
                placeholder="https://apps.apple.com/..."
                data-testid="input-app-store-url"
              />
            </div>
            <div>
              <Label htmlFor="play-store-url">Link da Google Play</Label>
              <Input
                id="play-store-url"
                type="url"
                value={appLinks.playStoreUrl}
                onChange={(e) =>
                  setAppLinks({ ...appLinks, playStoreUrl: e.target.value })
                }
                placeholder="https://play.google.com/..."
                data-testid="input-play-store-url"
              />
            </div>
            <div>
              <Label htmlFor="hotmart-url">Perfil Hotmart</Label>
              <Input
                id="hotmart-url"
                type="url"
                value={appLinks.hotmartProfileUrl}
                onChange={(e) =>
                  setAppLinks({
                    ...appLinks,
                    hotmartProfileUrl: e.target.value,
                  })
                }
                placeholder="https://hotmart.com/..."
                data-testid="input-hotmart-url"
              />
            </div>
            <Button type="submit" data-testid="button-save-links">
              <Save className="w-4 h-4 mr-2" />
              Salvar Links
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>Informações de Contato</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveContact} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={contactInfo.phone}
                  onChange={(e) =>
                    setContactInfo({ ...contactInfo, phone: e.target.value })
                  }
                  placeholder="(11) 99999-9999"
                  data-testid="input-contact-phone"
                />
              </div>
              <div>
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={contactInfo.email}
                  onChange={(e) =>
                    setContactInfo({ ...contactInfo, email: e.target.value })
                  }
                  placeholder="contato@fitpro.com.br"
                  data-testid="input-contact-email"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="whatsapp">WhatsApp (com código do país)</Label>
              <Input
                id="whatsapp"
                type="tel"
                value={contactInfo.whatsapp}
                onChange={(e) =>
                  setContactInfo({ ...contactInfo, whatsapp: e.target.value })
                }
                placeholder="5511999999999"
                data-testid="input-contact-whatsapp"
              />
            </div>
            <div>
              <Label htmlFor="address">Endereço</Label>
              <Input
                id="address"
                type="text"
                value={contactInfo.address}
                onChange={(e) =>
                  setContactInfo({ ...contactInfo, address: e.target.value })
                }
                placeholder="Rua do Fitness, 123 - Centro, São Paulo, SP"
                data-testid="input-contact-address"
              />
            </div>
            <Button type="submit" data-testid="button-save-contact">
              <Save className="w-4 h-4 mr-2" />
              Salvar Informações
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
