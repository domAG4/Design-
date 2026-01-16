import { Card, CardContent } from "@/components/ui/card";
import { Target } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Qui suis-je ?</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <Card className="border-2 hover:border-primary/50 transition-colors duration-300">
          <CardContent className="p-8 space-y-6">
            <p className="text-lg text-center leading-relaxed">
              Je suis <span className="font-semibold text-primary">Dominique Aguemon</span>, 
              passionné par le design et la communication visuelle.
            </p>
            
            <p className="text-lg text-center leading-relaxed">
              À travers <span className="font-semibold">Dominique Design</span>, j'aide les étudiants, 
              entreprises, associations et influenceurs à se démarquer grâce à des créations 
              professionnelles réalisées sur Canva.
            </p>
            
            <div className="pt-6 border-t border-border">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Mon objectif</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Transformer vos idées en visuels modernes, clairs et impactants.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;
