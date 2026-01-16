import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import attestation1 from "@/assets/attestation-1.png";
import attestation2 from "@/assets/attestation-2.png";
import attestation3 from "@/assets/attestation-3.png";

const portfolioItems = [
  { id: 1, image: attestation1, alt: "Attestation de Mérite - Mme KOUDAFOKE Diane" },
  { id: 2, image: attestation2, alt: "Attestation de Mérite - M. DOSSOU Mahougnon Emmanuel" },
  { id: 3, image: attestation3, alt: "Attestation de Mérite - M. KPOGBE ODILON ISSAC" },
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Mes Réalisations</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez mes réalisations Canva pour mes clients : affiches, logos, cartes et CV personnalisés.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {portfolioItems.map((item) => (
            <Card 
              key={item.id} 
              className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            >
              <CardContent className="p-0">
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img 
                    src={item.image} 
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button 
            size="lg"
            className="shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            asChild
          >
            <a 
              href="https://wa.me/2290153371636" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Commander un design comme celui-ci
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
