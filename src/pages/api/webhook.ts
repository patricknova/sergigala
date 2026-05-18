import type { APIRoute } from 'astro';
import { stripe } from '../../lib/stripe';
import { supabase } from '../../lib/supabase';
import { sendConfirmationEmail } from '../../lib/emails';

export const POST: APIRoute = async ({ request }) => {
  const body = await request.text();
  const sig = request.headers.get('stripe-signature') || '';
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

  let event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook Error: ${err.message}`);
    return new Response(`Webhook Error: ${err.message}`, { status: 400 });
  }

  // Gérer l'événement
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as any;
    
    // Extraire les métadonnées
    const { formule, date, type, names, dateEvent, theme, caution } = session.metadata;

    // Enregistrer dans Supabase
    const { error } = await supabase
      .from('reservations')
      .insert([
        {
          stripe_session_id: session.id,
          customer_email: session.customer_details?.email,
          customer_name: session.customer_details?.name,
          formule,
          event_date: date,
          event_type: type,
          magazine_names: names,
          magazine_theme: theme,
          caution_option: caution,
          amount_paid: session.amount_total / 100,
          status: 'paid_deposit'
        }
      ]);

    if (error) {
      console.error('Supabase Insert Error:', error);
    } else {
      // Envoyer l'email de confirmation
      if (session.customer_details?.email) {
        await sendConfirmationEmail(session.customer_details.email, {
          customerName: session.customer_details.name,
          formule,
          eventDate: date,
          amountPaid: session.amount_total / 100
        });
      }
    }
  }

  return new Response(JSON.stringify({ received: true }), { status: 200 });
};
