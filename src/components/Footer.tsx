import { Heart, Facebook, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">Dominique Design</h3>
            <p className="text-background/80">
              Créations graphiques professionnelles sur Canva
            </p>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <a 
              href="mailto:aguemondominique11@gmail.com"
              className="flex items-center gap-2 text-background/80 hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              aguemondominique11@gmail.com
            </a>
            <a 
              href="https://wa.me/2290153371636"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-background/80 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              WhatsApp : 0153371636
            </a>
            <div className="flex items-center gap-2 text-background/80">
              <Facebook className="w-4 h-4" />
              AGUEMON Aguemon Dominique
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-background/20 text-center">
          <p className="text-background/80 flex items-center justify-center gap-2 flex-wrap">
            © 2025 Dominique Design | Créé avec 
            <Heart className="w-4 h-4 text-primary fill-primary" />
            sur Lovable
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
