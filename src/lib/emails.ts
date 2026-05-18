import { resend } from './resend';

export const sendConfirmationEmail = async (to: string, data: any) => {
  const { customerName, formule, eventDate, amountPaid } = data;

  try {
    const { data: resendData, error } = await resend.emails.send({
      from: 'LumiGala <contact@lumigala.fr>',
      to: [to],
      subject: 'Confirmation de votre réservation LumiGala',
      html: `
        <div style="font-family: 'Inter', sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; overflow: hidden;">
          <div style="background-color: #5A0F1B; padding: 40px; text-align: center;">
            <h1 style="color: #D4AF37; margin: 0; font-family: 'Cormorant Garamond', serif; font-size: 32px;">LumiGala</h1>
          </div>
          <div style="padding: 40px; color: #333; line-height: 1.6;">
            <h2 style="color: #5A0F1B;">Merci pour votre réservation, ${customerName} !</h2>
            <p>Nous avons bien reçu votre acompte pour la formule <strong>${formule.toUpperCase()}</strong>.</p>
            <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
            <p><strong>Détails de l'événement :</strong></p>
            <ul>
              <li><strong>Date :</strong> ${eventDate}</li>
              <li><strong>Formule :</strong> ${formule}</li>
              <li><strong>Acompte payé :</strong> ${amountPaid} €</li>
            </ul>
            <p>Nous reviendrons vers vous très prochainement pour finaliser les détails de votre personnalisation Magazine Box.</p>
            <p>À très bientôt,</p>
            <p>L'équipe LumiGala</p>
          </div>
          <div style="background-color: #f9f9f9; padding: 20px; text-align: center; font-size: 12px; color: #999;">
            © ${new Date().getFullYear()} LumiGala. Tous droits réservés.
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend Error:', error);
      return { success: false, error };
    }

    return { success: true, data: resendData };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
};
