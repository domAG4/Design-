import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { CalendarIcon, Clock } from "lucide-react";
import { format, isSameDay } from "date-fns";
import { fr } from "date-fns/locale";

interface Order {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  design_type: string;
  description: string;
  budget: string;
  delivery_date: string;
  status: string;
  created_at: string;
}

interface OrderCalendarProps {
  orders: Order[];
}

export const OrderCalendar = ({ orders }: OrderCalendarProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const getOrdersForDate = (date: Date) => {
    return orders.filter(order => 
      isSameDay(new Date(order.delivery_date), date)
    );
  };

  const getDateWithOrders = () => {
    return orders.map(order => new Date(order.delivery_date));
  };

  const selectedDateOrders = selectedDate ? getOrdersForDate(selectedDate) : [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-500';
      case 'in_progress': return 'bg-blue-500';
      case 'completed': return 'bg-green-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending': return 'En attente';
      case 'in_progress': return 'En cours';
      case 'completed': return 'Terminé';
      case 'cancelled': return 'Annulé';
      default: return status;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5" />
            Calendrier des livraisons
          </CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border"
            modifiers={{
              hasOrders: getDateWithOrders(),
            }}
            modifiersStyles={{
              hasOrders: {
                fontWeight: 'bold',
                textDecoration: 'underline',
                color: 'hsl(var(--primary))',
              }
            }}
            locale={fr}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            {selectedDate ? format(selectedDate, "d MMMM yyyy", { locale: fr }) : "Sélectionnez une date"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedDateOrders.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              Aucune livraison prévue pour cette date
            </p>
          ) : (
            <div className="space-y-3">
              {selectedDateOrders.map(order => (
                <Dialog key={order.id}>
                  <DialogTrigger asChild>
                    <div className="p-3 rounded-lg border hover:bg-accent cursor-pointer transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-sm">{order.customer_name}</h4>
                        <Badge variant="secondary" className={`${getStatusColor(order.status)} text-white`}>
                          {getStatusLabel(order.status)}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-1">{order.design_type}</p>
                      <p className="text-xs font-semibold">{order.budget} FCFA</p>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Détails de la commande</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2">Informations client</h4>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div><span className="font-medium">Nom:</span> {order.customer_name}</div>
                          <div><span className="font-medium">Email:</span> {order.customer_email}</div>
                          <div><span className="font-medium">Téléphone:</span> {order.customer_phone}</div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Détails du projet</h4>
                        <div className="space-y-2 text-sm">
                          <div><span className="font-medium">Type:</span> {order.design_type}</div>
                          <div><span className="font-medium">Budget:</span> {order.budget} FCFA</div>
                          <div><span className="font-medium">Livraison souhaitée:</span> {format(new Date(order.delivery_date), "d MMMM yyyy", { locale: fr })}</div>
                          <div>
                            <span className="font-medium">Description:</span>
                            <p className="mt-1 p-3 bg-muted rounded-md">{order.description}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
