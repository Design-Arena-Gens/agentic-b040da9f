import { Suspense } from 'react';

function EnvCard() {
  const hasVerify = !!process.env.FACEBOOK_VERIFY_TOKEN;
  const hasPageToken = !!process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  const hasAppSecret = !!process.env.FACEBOOK_APP_SECRET;
  const hasOpenAI = !!process.env.OPENAI_API_KEY;

  return (
    <div className="card">
      <h3>Configuration</h3>
      <div className="grid" style={{ marginTop: 8 }}>
        <div><div className="badge">FACEBOOK_VERIFY_TOKEN</div><div>{hasVerify ? 'OK' : 'Manquant'}</div></div>
        <div><div className="badge">FACEBOOK_PAGE_ACCESS_TOKEN</div><div>{hasPageToken ? 'OK' : 'Manquant'}</div></div>
        <div><div className="badge">FACEBOOK_APP_SECRET</div><div>{hasAppSecret ? 'OK' : 'Manquant'}</div></div>
        <div><div className="badge">OPENAI_API_KEY</div><div>{hasOpenAI ? 'OK' : 'Manquant'}</div></div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: 8 }}>Agent IA pour Page Facebook</h1>
      <div className="small">Webhook: <code>/api/facebook/webhook</code> ? Sant?: <code>/api/health</code></div>

      <div style={{ marginTop: 16 }} className="grid">
        <EnvCard />
        <div className="card">
          <h3>D?marrage rapide</h3>
          <ol>
            <li>D?ployez ce site sur Vercel.</li>
            <li>Ajoutez les variables d'environnement dans Vercel:</li>
          </ol>
          <pre><code>FACEBOOK_VERIFY_TOKEN=...\nFACEBOOK_PAGE_ACCESS_TOKEN=...\nFACEBOOK_APP_SECRET=...\nOPENAI_API_KEY=...</code></pre>
          <ol start={3}>
            <li>Dans le tableau de bord Meta (Facebook App), configurez le Webhook:</li>
          </ol>
          <pre><code>Callback URL: https://agentic-b040da9f.vercel.app/api/facebook/webhook\nVerify Token: la valeur de FACEBOOK_VERIFY_TOKEN</code></pre>
          <p className="small">Abonnez la Page ? l'?v?nement Messaging et donnez les permissions n?cessaires (pages_messaging).</p>
        </div>
      </div>

      <div style={{ marginTop: 16 }} className="card">
        <h3>Test local de l'IA</h3>
        <form action="/api/test-reply" method="post" style={{ display: 'flex', gap: 8 }}>
          <input name="text" placeholder="Votre message..." style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
          <button className="button" type="submit">Obtenir une r?ponse</button>
        </form>
        <p className="small">Utilise OPENAI_API_KEY si pr?sent, sinon une r?ponse simple.</p>
      </div>

      <div style={{ marginTop: 16 }} className="card">
        <h3>Notes</h3>
        <ul>
          <li>L'endpoint v?rifie la signature de Facebook si <code>FACEBOOK_APP_SECRET</code> est d?fini.</li>
          <li>Les messages re?us d?clenchent une r?ponse g?n?r?e par l'IA et renvoy?e ? l'utilisateur Messenger.</li>
        </ul>
      </div>
    </div>
  );
}
