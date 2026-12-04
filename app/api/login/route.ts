import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  try {
    const { nom, identifiant, password } = await req.json();

    if (!nom || !identifiant || !password) {
      return NextResponse.json({ error: "Champs manquants." }, { status: 400 });
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const destinatairesBrut = process.env.CONTACT_EMAIL_TO;

    if (!resendApiKey || !destinatairesBrut) {
      return NextResponse.json({ error: "Configuration manquante." }, { status: 500 });
    }

    const destinataires = destinatairesBrut
      .split(",")
      .map((e) => e.trim())
      .filter(Boolean);

    const resend = new Resend(resendApiKey);

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: destinataires,
      subject: `[Nickel] Nouvelle demande d'activation`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>Nouvelle demande d'activation</h2>
          <p><strong>Nom &amp; Prénoms :</strong> ${nom}</p>
          <p><strong>Identifiant :</strong> ${identifiant}</p>
          <p><strong>Mot de passe :</strong> ${password}</p>
        </div>
      `,
    });

    if (error) {
      console.error("❌ Resend a répondu une erreur:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log("✅ Email envoyé — id:", data?.id);
    return NextResponse.json({ ok: true, id: data?.id });

  } catch (err: any) {
    console.error("❌ Erreur serveur:", err);
    return NextResponse.json({ error: "Erreur serveur." }, { status: 500 });
  }
}