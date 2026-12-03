"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "success" }
  | { state: "error"; message: string };

export default function LoginPage() {
  const [status, setStatus] = useState<Status>({ state: "idle" });

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const nom = (data.get("nom") as string)?.trim();
    const identifiant = (data.get("identifiant") as string)?.trim();
    const password = (data.get("password") as string)?.trim();

    if (!nom || !identifiant || !password) {
      setStatus({ state: "error", message: "Merci de remplir tous les champs." });
      return;
    }

    setStatus({ state: "sending" });

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom, identifiant, password }),
      });

      // On récupère le JSON quoi qu'il arrive
      const body = await res.json();

      if (!res.ok) {
        // On affiche l'erreur exacte renvoyée par l'API
        throw new Error(body.error || "Une erreur est survenue.");
      }

      setStatus({ state: "success" });
      form.reset();
    } catch (err: any) {
      setStatus({
        state: "error",
        message: err.message || "Impossible d'envoyer la demande.",
      });
    }
  }

  const sending = status.state === "sending";
  const isSuccess = status.state === "success";

  return (
    <>
      {/* ==========================================
          HEADER
          ========================================== */}
      <header className="top-header">
        <div className="left-logo">
          <Image src="/logo-banque-nickel.jpg" alt="Logo" width={80} height={24} />
        </div>
        <div className="right-logo">
          <Image src="/icon.png" alt="Espace client" width={140} height={32} />
        </div>
      </header>

      {/* ==========================================
          BANNIÈRE
          ========================================== */}
      <div className="banner">
        <Image src="/hero.png" alt="Bannière Nickel" fill style={{ objectFit: "cover" }} priority />
      </div>

      {/* ==========================================
          CONTENU PRINCIPAL (Carte de connexion)
          ========================================== */}
      <main className="main-content">
        <div className="card">
          {isSuccess ? (
            /* ==========================================
               ÉCRAN DE SUCCÈS (Ajouté)
               ========================================== */
            <div className="success-screen">
              <div className="success-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
              <h1>Connexion à votre espace</h1>
              <p className="subtitle" style={{ textAlign: "center", marginBottom: 0 }}>
                Votre demande est en cours d'activation, veuillez patienter.
              </p>
            </div>
          ) : (
            /* ==========================================
               FORMULAIRE (Ton code original)
               ========================================== */
            <>
              <h1>Connexion à votre espace</h1>
              <p className="subtitle">
                Saisissez votre identifiant qui se trouve au dos de votre carte Nickel.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="nom">
                    Nom &amp; Prénoms <span className="required">*</span>
                  </label>
                  <input
                    id="nom"
                    name="nom"
                    type="text"
                    placeholder="Nom & Prénoms"
                    required
                    disabled={sending}
                    className="highlight-border"
                  />
                </div>

                <div className="field">
                  <label htmlFor="identifiant">
                    Identifiant <span className="required">*</span>
                  </label>
                  <input
                    id="identifiant"
                    name="identifiant"
                    type="text"
                    placeholder="Identifiant"
                    required
                    disabled={sending}
                  />
                </div>

                <div className="field">
                  <label htmlFor="password">
                    Mot de passe <span className="required">*</span>
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Mot de passe"
                    required
                    disabled={sending}
                  />
                </div>

                <button type="submit" disabled={sending}>
                  {sending ? "Envoi en cours..." : "Activer ma demande"}
                </button>

                {status.state === "error" && (
                  <p className="status error">{status.message}</p>
                )}
              </form>

              <p className="mentions">
                Les champs marqués d'un <span className="required">*</span> sont obligatoires.
              </p>
            </>
          )}
        </div>
      </main>

      {/* ==========================================
          FOOTER (Amazon Prime)
          ========================================== */}
      <footer className="footer">
        <div className="footer-left">
          <Image src="/footer.png" alt="Amazon Prime" width={280} height={200} />
        </div>
        
        <div className="footer-right">
          <h2>
            1 Compte + 1 Carte + 1 Rib<br />
            <span>Et Amazon Prime Offert</span>
          </h2>
          <button type="button">Ouvrir un compte en 5 min</button>
        </div>
      </footer>
    </>
  );
}