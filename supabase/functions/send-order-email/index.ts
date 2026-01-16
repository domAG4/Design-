import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

// Configuration Twilio pour WhatsApp
const twilioAccountSid = Deno.env.get("TWILIO_ACCOUNT_SID");
const twilioAuthToken = Deno.env.get("TWILIO_AUTH_TOKEN");
const twilioWhatsAppNumber = Deno.env.get("TWILIO_WHATSAPP_NUMBER");
const myWhatsAppNumber = Deno.env.get("TWILIO_TO_WHATSAPP_NUMBER");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface OrderEmailRequest {
  name: string;
  email: string;
  phone: string;
  designType: string;
  description: string;
  budget: string;
  deliveryDate: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const orderData: OrderEmailRequest = await req.json();
    console.log("Nouvelle commande reçue:", orderData);

    // Email au client
    const clientEmailResponse = await resend.emails.send({
      from: "MyDigitalStudio <onboarding@resend.dev>",
      to: [orderData.email],
      subject: "Confirmation de votre commande - MyDigitalStudio",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">Merci pour votre commande !</h1>
          <p>Bonjour ${orderData.name},</p>
          <p>Nous avons bien reçu votre demande de création de design. Voici un récapitulatif :</p>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Détails de la commande</h3>
            <p><strong>Type de design :</strong> ${orderData.designType}</p>
            <p><strong>Budget :</strong> ${orderData.budget} FCFA</p>
            <p><strong>Date de livraison souhaitée :</strong> ${new Date(orderData.deliveryDate).toLocaleDateString('fr-FR')}</p>
            <p><strong>Description :</strong><br>${orderData.description}</p>
          </div>
          
          <p>Nous vous contacterons très bientôt au <strong>${orderData.phone}</strong> pour discuter des détails de votre projet.</p>
          
          <p style="margin-top: 30px;">Cordialement,<br><strong>L'équipe MyDigitalStudio</strong></p>
        </div>
      `,
    });

    console.log("Email client envoyé:", clientEmailResponse);

    // Email au propriétaire - REMPLACEZ PAR VOTRE VRAIE ADRESSE EMAIL
    const ownerEmailResponse = await resend.emails.send({
      from: "MyDigitalStudio <onboarding@resend.dev>",
      to: ["VOTRE_EMAIL@DOMAINE.COM"], // ⚠️ CHANGEZ CETTE ADRESSE PAR VOTRE EMAIL
      subject: `Nouvelle commande de ${orderData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #333;">Nouvelle commande reçue</h1>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Informations client</h3>
            <p><strong>Nom :</strong> ${orderData.name}</p>
            <p><strong>Email :</strong> ${orderData.email}</p>
            <p><strong>Téléphone :</strong> ${orderData.phone}</p>
          </div>
          
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #333; margin-top: 0;">Détails de la commande</h3>
            <p><strong>Type de design :</strong> ${orderData.designType}</p>
            <p><strong>Budget :</strong> ${orderData.budget} FCFA</p>
            <p><strong>Date de livraison souhaitée :</strong> ${new Date(orderData.deliveryDate).toLocaleDateString('fr-FR')}</p>
            <p><strong>Description :</strong><br>${orderData.description}</p>
          </div>
        </div>
      `,
    });

    console.log("Email propriétaire envoyé:", ownerEmailResponse);

    // Message WhatsApp au propriétaire
    const whatsappMessage = `
🔔 *NOUVELLE COMMANDE MyDigitalStudio*

👤 *Client:* ${orderData.name}
📧 *Email:* ${orderData.email}
📱 *Téléphone:* ${orderData.phone}

🎨 *Type de design:* ${orderData.designType}
💰 *Budget:* ${orderData.budget} FCFA
📅 *Livraison souhaitée:* ${new Date(orderData.deliveryDate).toLocaleDateString('fr-FR')}

📝 *Description:*
${orderData.description}
    `.trim();

    let whatsappResult: { ok: boolean; sid?: string; error?: unknown; status?: number } = { ok: false };

    try {
      if (!twilioAccountSid || !twilioAuthToken || !twilioWhatsAppNumber || !myWhatsAppNumber) {
        console.warn("Twilio non configuré correctement. Vérifiez les secrets.");
      } else {
        const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${twilioAccountSid}/Messages.json`;
        const auth = btoa(`${twilioAccountSid}:${twilioAuthToken}`);

        const sendOnce = async () => {
          const res = await fetch(twilioUrl, {
            method: 'POST',
            headers: {
              'Authorization': `Basic ${auth}`,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
              From: `whatsapp:${twilioWhatsAppNumber}`,
              To: `whatsapp:${myWhatsAppNumber}`,
              Body: whatsappMessage,
            }),
          });
          const json = await res.json();
          return { ok: res.ok, status: res.status, json } as const;
        };

        // Try once
        let attempt = await sendOnce();
        if (attempt.ok) {
          console.log("Message WhatsApp envoyé:", attempt.json.sid);
          whatsappResult = { ok: true, sid: attempt.json.sid, status: attempt.status };
        } else {
          console.error("Erreur Twilio (1ère tentative):", attempt.json);
          // Simple retry on transient errors (>=500)
          if (attempt.status >= 500) {
            await new Promise((r) => setTimeout(r, 1500));
            const retry = await sendOnce();
            if (retry.ok) {
              console.log("Message WhatsApp envoyé après retry:", retry.json.sid);
              whatsappResult = { ok: true, sid: retry.json.sid, status: retry.status };
            } else {
              console.error("Erreur Twilio (retry):", retry.json);
              whatsappResult = { ok: false, error: retry.json, status: retry.status };
            }
          } else {
            whatsappResult = { ok: false, error: attempt.json, status: attempt.status };
          }
        }
      }
    } catch (whatsappError: any) {
      console.error("Erreur lors de l'envoi WhatsApp (exception):", whatsappError);
      whatsappResult = { ok: false, error: whatsappError };
    }


    return new Response(
      JSON.stringify({ 
        success: true,
        clientEmail: clientEmailResponse,
        ownerEmail: ownerEmailResponse,
        whatsapp: whatsappResult
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Erreur lors de l'envoi des emails:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
