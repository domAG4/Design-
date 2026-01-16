import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Palette, CreditCard, FileUser, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Palette,
    title: "Affiches publicitaires",
    description: "Des visuels modernes et attractifs pour vos événements ou promotions.",
  },
  {
    icon: Palette,
    title: "Logos professionnels",
    description: "Une identité visuelle qui reflète votre marque.",
  },
  {
    icon: CreditCard,
    title: "Cartes & Flyers",
    description: "Invitations, cartes de visite ou flyers au design élégant.",
  },
  {
    icon: FileUser,
    title: "CV Design",
    description: "Mettez vos compétences en valeur avec un CV qui attire l'attention.",
  },
  {
    icon: Facebook,
    title: "Publications Facebook",
    description: "Des contenus visuels prêts à booster votre visibilité.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Ce que je fais pour vous</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/50"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            asChild
          >
            <a href="#portfolio">Voir mes créations</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
