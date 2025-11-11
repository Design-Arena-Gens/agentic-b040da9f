# Agent IA pour Page Facebook

Application Next.js déployable sur Vercel, fournissant un webhook Messenger et des réponses IA automatiques pour votre page Facebook.

## Variables d'environnement

Configurer dans Vercel (Project Settings → Environment Variables) :

- FACEBOOK_VERIFY_TOKEN: jeton de vérification pour l'abonnement du webhook
- FACEBOOK_PAGE_ACCESS_TOKEN: jeton de page (Graph API) pour envoyer des messages
- FACEBOOK_APP_SECRET: secret de l'app Facebook (vérification de signature X-Hub-Signature-256)
- OPENAI_API_KEY: clé OpenAI pour générer les réponses

## Endpoints

- GET /api/health: statut basique
- GET /api/facebook/webhook: vérification du webhook (Facebook enverra hub.challenge)
- POST /api/facebook/webhook: réception des messages et réponse automatique
- POST /api/test-reply: tester la génération de réponse IA localement

## Déploiement sur Vercel

1. Installer les dépendances et construire :

```bash
npm install
npm run build
```

2. Déployer (prod) :

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-b040da9f
```

3. URL de prod: https://agentic-b040da9f.vercel.app

## Configuration Facebook

1. Créez une App sur developers.facebook.com et activez Messenger.
2. Dans Webhooks, ajoutez l'abonnement Page avec :
   - Callback URL: https://agentic-b040da9f.vercel.app/api/facebook/webhook
   - Verify Token: la valeur de FACEBOOK_VERIFY_TOKEN
3. Générez un Page Access Token et assignez-le à la variable FACEBOOK_PAGE_ACCESS_TOKEN.
4. Donnez les permissions nécessaires (pages_messaging, pages_manage_metadata, etc.) et abonnez votre Page.

## Notes techniques

- La signature X-Hub-Signature-256 est vérifiée si FACEBOOK_APP_SECRET est définie.
- Les réponses IA utilisent OpenAI (modèle gpt-4o-mini).
- Le corps brut est lu pour valider la signature avant parsing JSON.

## Développement local

```bash
npm install
npm run dev
```

Ouvrez http://localhost:3000. La page d'accueil indique l'état des variables d'environnement. 