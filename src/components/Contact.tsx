import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Facebook, Mail, Phone } from "lucide-react";
import { OrderForm } from "./OrderForm";

const contactMethods = [
  {
    icon: Phone,
    label: "WhatsApp",
    value: "0153371636",
    link: "https://wa.me/2290153371636",
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "AGUEMON Aguemon Dominique",
    link: "#",
  },
  {
    icon: Mail,
    label: "Email",
    value: "aguemondominique11@gmail.com",
    link: "mailto:aguemondominique11@gmail.com",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-br from-secondary/30 via-primary/5 to-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">Travaillons ensemble 🎯</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Vous avez un projet ? Une idée à concrétiser ?<br />
            Contactez-moi directement, et créons ensemble un visuel qui vous représente.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <Card 
                key={index}
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/50"
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold mb-1">{method.label}</p>
                    <a 
                      href={method.link}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors break-words"
                      target={method.label === "Email" ? undefined : "_blank"}
                      rel={method.label === "Email" ? undefined : "noopener noreferrer"}
                    >
                      {method.value}
                    </a>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <OrderForm />
          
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
              <MessageCircle className="w-5 h-5 mr-2" />
              Discuter maintenant
            </a>
          </Button>
          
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

export default Contact;
