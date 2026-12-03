# Formulaire de contact — Next.js + Resend

Formulaire de contact (Nom, Email, Sujet, Message) qui envoie chaque
soumission directement dans ta boîte email. 100% gratuit à faire tourner.

## Stack
- **Next.js 14** (App Router) — front + API route serverless, fait pour Vercel.
- **Resend** — envoi d'email, gratuit jusqu'à 3000 emails/mois (100/jour).

## 1. Installer les dépendances
```bash
npm install
```

## 2. Créer un compte Resend (gratuit)
1. Va sur https://resend.com et crée un compte.
2. Dans "API Keys", crée une clé — copie-la.
3. (Optionnel mais recommandé) Dans "Domains", ajoute et vérifie ton propre
   domaine pour pouvoir envoyer depuis `contact@tondomaine.com` au lieu de
   l'adresse de test `onboarding@resend.dev`. Sans domaine vérifié, le mode
   test fonctionne déjà très bien pour commencer.

## 3. Variables d'environnement
Copie `.env.example` en `.env.local` et remplis :
```bash
cp .env.example .env.local
```
- `RESEND_API_KEY` : ta clé Resend
- `CONTACT_EMAIL_TO` : l'email (ou les emails, séparés par une virgule) qui
  doivent recevoir les messages, ex. `toi@exemple.com,associe@exemple.com`
- `CONTACT_EMAIL_FROM` : `onboarding@resend.dev` pour tester, ou une adresse
  sur ton domaine vérifié en prod

## 4. Tester en local
```bash
npm run dev
```
Ouvre http://localhost:3000, remplis le formulaire et vérifie que l'email
arrive bien.

## 5. Déployer sur Vercel (gratuit)
1. Pousse ce projet sur un repo GitHub.
2. Sur https://vercel.com, "New Project" → importe le repo.
3. Dans les réglages du projet Vercel → **Environment Variables**, ajoute
   les 3 mêmes variables (`RESEND_API_KEY`, `CONTACT_EMAIL_TO`,
   `CONTACT_EMAIL_FROM`).
4. Déploie. Vercel détecte Next.js automatiquement, aucune config
   supplémentaire nécessaire.

## Anti-spam
Un champ "honeypot" invisible (`company`) est déjà intégré : les bots qui
remplissent tous les champs d'un formulaire se font piéger automatiquement,
sans captcha visible pour tes vrais visiteurs.

## Personnalisation
- Couleurs / typographie : `app/globals.css` (variable `--accent` pour la
  couleur principale, supporte déjà le mode sombre automatique).
- Champs du formulaire : `app/page.tsx`.
- Contenu de l'email reçu : `app/api/contact/route.ts`.



