import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const orderFormSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis").max(100, "Le nom doit faire moins de 100 caractères"),
  email: z.string().trim().email("Email invalide").max(255, "L'email doit faire moins de 255 caractères"),
  phone: z.string().trim().min(8, "Numéro de téléphone invalide").max(20, "Numéro trop long"),
  designType: z.string().min(1, "Veuillez sélectionner un type de design"),
  description: z.string().trim().min(10, "La description doit contenir au moins 10 caractères").max(1000, "La description doit faire moins de 1000 caractères"),
  budget: z.string().min(1, "Le budget est requis"),
  deliveryDate: z.string().min(1, "La date de livraison est requise"),
});

type OrderFormValues = z.infer<typeof orderFormSchema>;

const designTypes = [
  "Affiche publicitaire",
  "Logo",
  "Carte de visite",
  "CV professionnel",
  "Publication réseaux sociaux",
  "Flyer",
  "Bannière web",
  "Autre",
];

export const OrderForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<OrderFormValues>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      designType: "",
      description: "",
      budget: "",
      deliveryDate: "",
    },
  });

  const onSubmit = async (data: OrderFormValues) => {
    setIsSubmitting(true);
    
    try {
      // Sauvegarder dans la base de données
      const { error: dbError } = await supabase
        .from("orders")
        .insert({
          customer_name: data.name,
          customer_email: data.email,
          customer_phone: data.phone,
          design_type: data.designType,
          description: data.description,
          budget: data.budget,
          delivery_date: data.deliveryDate,
          status: "pending",
        });

      if (dbError) throw dbError;

      const { data: fnData, error: emailError } = await supabase.functions.invoke("send-order-email", {
        body: data,
      });

      if (emailError) {
        console.error("Erreur email:", emailError);
      }

      if (fnData?.whatsapp && fnData.whatsapp.ok === false) {
        console.warn("WhatsApp non envoyé:", fnData.whatsapp);
        toast({
          title: "Message WhatsApp non envoyé",
          description: "Commande reçue, mais la notification WhatsApp a échoué.",
        });
      }

      toast({
        title: "Commande envoyée !",
        description: "Nous vous contacterons très bientôt.",
      });
      
      form.reset();
      setIsOpen(false);
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="text-lg px-8 py-6">
          Commander un design
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Formulaire de commande</DialogTitle>
          <DialogDescription>
            Remplissez le formulaire ci-dessous pour nous faire part de votre projet
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nom complet *</FormLabel>
                  <FormControl>
                    <Input placeholder="Votre nom" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email *</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="votre@email.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Téléphone *</FormLabel>
                  <FormControl>
                    <Input type="tel" placeholder="+229 XX XX XX XX" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="designType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type de design *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionnez le type de design" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {designTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description du projet *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Décrivez votre projet en détail..."
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Budget (FCFA) *</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: 50000" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="deliveryDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date de livraison souhaitée *</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Envoi en cours..." : "Envoyer la commande"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
