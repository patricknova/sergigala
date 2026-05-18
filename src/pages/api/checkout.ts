import type { APIRoute } from 'astro';
import { stripe } from '../../lib/stripe';

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { formule, date, type, names, dateEvent, theme, caution } = data;

    // Tarifs totaux (HT/TVA non applicable)
    const prices: Record<string, number> = {
      essence: 599,
      signature: 849,
      prestige: 1290,
      corporate: 990
    };

    const totalPrice = prices[formule] || 849;
    
    // Calcul de l'acompte (30%) en centimes pour Stripe
    const depositAmount = Math.round(totalPrice * 0.3 * 100);

    // Options additionnelles (Assurances)
    let extraAmount = 0;
    if (caution === 'assurance') extraAmount += 29 * 100;
    if (caution === 'annulation') extraAmount += 19 * 100;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: `Acompte Réservation LumiGala - Formule ${formule.toUpperCase()}`,
              description: `Événement le ${date}. Personnalisation : ${names || 'N/A'}.`,
            },
            unit_amount: depositAmount + extraAmount,
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${new URL(request.url).origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${new URL(request.url).origin}/#reservation`,
      metadata: {
        formule,
        date,
        type,
        names,
        dateEvent,
        theme,
        caution
      }
    });

    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    console.error('Stripe Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
