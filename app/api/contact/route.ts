import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
  try {
    const { nom, email, sujet, message } = await req.json();

    if (!nom || !email || !sujet || !message) {
      return NextResponse.json(
        { error: "Tous les champs sont obligatoires." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Adresse email invalide." },
        { status: 400 }
      );
    }

    const destinataireBrut = process.env.CONTACT_EMAIL_TO;
    if (!destinataireBrut) {
      return NextResponse.json(
        { error: "Configuration serveur manquante (CONTACT_EMAIL_TO)." },
        { status: 500 }
      );
    }

    // CONTACT_EMAIL_TO peut contenir une ou plusieurs adresses séparées par une virgule
    // ex: "toi@exemple.com,associe@exemple.com"
    const destinataires = destinataireBrut
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean);

    await resend.emails.send({
      // En test (sans domaine vérifié chez Resend), utilise "onboarding@resend.dev".
      // Une fois ton domaine vérifié sur resend.com/domains, remplace par une adresse sur ton domaine.
      from: process.env.CONTACT_EMAIL_FROM || "onboarding@resend.dev",
      to: destinataires,
      replyTo: email,
      subject: `[Contact] ${sujet}`,
      html: `
        <div style="font-family: Arial, sans-serif; font-size: 15px; color: #1a1a1a; line-height: 1.6;">
          <h2 style="margin: 0 0 16px;">Nouveau message depuis le formulaire de contact</h2>
          <p><strong>Nom :</strong> ${escapeHtml(nom)}</p>
          <p><strong>Email :</strong> ${escapeHtml(email)}</p>
          <p><strong>Sujet :</strong> ${escapeHtml(sujet)}</p>
          <p><strong>Message :</strong></p>
          <p style="white-space: pre-wrap; background: #f6f5f3; padding: 14px; border-radius: 8px;">${escapeHtml(
            message
          )}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Erreur envoi email:", err);
    return NextResponse.json(
      { error: "Échec de l'envoi, réessaie plus tard." },
      { status: 500 }
    );
  }
}
