import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

/**
 * Public whale-conversion ad page.
 * Renders the backend-generated HTML inside a full-viewport iframe so the
 * standalone page looks exactly the same as the downloaded .html file.
 */
export default function PublicAdPage() {
  const { slug } = useParams();
  const [status, setStatus] = useState('checking'); // checking | ok | missing

  useEffect(() => {
    document.body.style.background = '#000';
    (async () => {
      try {
        const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/public/adpages/${slug}`);
        if (!res.ok) { setStatus('missing'); return; }
        const data = await res.json();
        document.title = `${data.model_name} — ${data.tagline || 'Online now'}`;
        setStatus('ok');
      } catch { setStatus('missing'); }
    })();
  }, [slug]);

  if (status === 'checking') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-7 h-7 text-pink-400 animate-spin" />
      </div>
    );
  }

  if (status === 'missing') {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
        <div className="text-6xl mb-4">✦</div>
        <h1 className="text-2xl font-bold">She's already offline</h1>
        <p className="text-zinc-400 mt-2">This page has expired or doesn't exist.</p>
      </div>
    );
  }

  return (
    <iframe
      data-testid="public-adpage-iframe"
      title="ad"
      src={`${process.env.REACT_APP_BACKEND_URL}/api/public/adpages/${slug}/html`}
      style={{ border: 0, width: '100vw', height: '100vh', display: 'block' }}
    />
  );
}
