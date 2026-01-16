import { Button } from "@/components/ui/button";
import { Palette } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-[90vh] flex items-center justify-center px-4 py-20 bg-gradient-to-br from-background via-gold-light/10 to-background">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="inline-flex items-center justify-center p-3 mb-6 rounded-full bg-primary/10">
          <Palette className="w-12 h-12 text-primary" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
            Dominique Design
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Donnez vie à vos idées avec des designs uniques et percutants.
        </p>
        
        <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
          Je crée vos affiches, logos, cartes, CV et publications Facebook avec soin et créativité sur Canva.
        </p>
        
        <div className="pt-4">
          <Button 
            size="lg"
            className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            asChild
          >
            <a 
              href="https://wa.me/2290153371636" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Commander un design maintenant
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
