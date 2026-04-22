import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, LogOut, ExternalLink, Pencil, Trash2, Download, Copy, Sparkles, Loader2, Inbox, LayoutGrid } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { useAuth } from '../../lib/auth';
import { api, formatApiError } from '../../lib/api';
import { toast } from 'sonner';
import ApplicationsTab from './ApplicationsTab';

export default function AdminDashboard() {
  const { logout, user } = useAuth();
  const nav = useNavigate();
  const [tab, setTab] = useState('adpages');
  const [items, setItems] = useState(null);
  const [err, setErr] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get('/admin/adpages');
      setItems(data);
    } catch (e) { setErr(formatApiError(e.response?.data?.detail) || e.message); }
  };

  useEffect(() => { load(); }, []);

  const onDelete = async (id) => {
    if (!window.confirm('Delete this ad page?')) return;
    try {
      await api.delete(`/admin/adpages/${id}`);
      toast.success('Ad page deleted');
      setItems(items.filter((x) => x.id !== id));
    } catch (e) { toast.error(formatApiError(e.response?.data?.detail)); }
  };

  const onDownload = async (item) => {
    try {
      const res = await api.get(`/admin/adpages/${item.id}/html`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'text/html' }));
      const a = document.createElement('a');
      a.href = url; a.download = `${item.slug}.html`;
      document.body.appendChild(a); a.click(); a.remove();
      window.URL.revokeObjectURL(url);
      toast.success('HTML downloaded');
    } catch (e) { toast.error(formatApiError(e.response?.data?.detail)); }
  };

  const copyLink = (slug) => {
    const url = `${window.location.origin}/ad/${slug}`;
    navigator.clipboard.writeText(url);
    toast.success('Public link copied');
  };

  const onLogout = async () => { await logout(); nav('/admin/login', { replace: true }); };

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-black/70 border-b border-pink-500/15">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-teal-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-black" />
            </div>
            <div>
              <div className="text-sm uppercase tracking-widest text-zinc-400">Fluffin Admin</div>
              <div className="text-lg font-bold">Ad Pages</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-400 hidden md:inline">{user?.email}</span>
            <Button data-testid="admin-logout-btn" onClick={onLogout} variant="ghost" className="text-zinc-300 hover:text-pink-400 hover:bg-pink-500/5">
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center gap-2 mb-8 border-b border-zinc-900 pb-0">
          <button
            data-testid="admin-tab-adpages"
            onClick={() => setTab('adpages')}
            className={`px-4 py-2.5 -mb-px border-b-2 text-sm font-semibold inline-flex items-center gap-2 transition-colors ${tab === 'adpages' ? 'border-pink-400 text-white' : 'border-transparent text-zinc-400 hover:text-zinc-200'}`}
          >
            <LayoutGrid className="w-4 h-4" /> Ad Pages
          </button>
          <button
            data-testid="admin-tab-applications"
            onClick={() => setTab('applications')}
            className={`px-4 py-2.5 -mb-px border-b-2 text-sm font-semibold inline-flex items-center gap-2 transition-colors ${tab === 'applications' ? 'border-teal-400 text-white' : 'border-transparent text-zinc-400 hover:text-zinc-200'}`}
          >
            <Inbox className="w-4 h-4" /> Applications
          </button>
        </div>

        {tab === 'applications' ? <ApplicationsTab /> : (<>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold leading-tight">Whale-conversion <span className="bg-gradient-to-r from-pink-400 to-teal-300 text-transparent bg-clip-text">ad pages</span></h1>
            <p className="text-zinc-400 mt-1 max-w-2xl">Generate standalone HTML landing pages for any model. Each page is baked with 5 psychological drivers — attention, low barrier, tease, scarcity, escalation.</p>
          </div>
          <Link to="/admin/new">
            <Button data-testid="admin-new-adpage-btn" className="bg-gradient-to-r from-pink-500 to-teal-400 text-black font-bold">
              <Plus className="w-4 h-4 mr-2" /> New ad page
            </Button>
          </Link>
        </div>

        {err ? <div className="text-red-400 mb-4">{err}</div> : null}

        {items === null ? (
          <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-teal-400" /></div>
        ) : items.length === 0 ? (
          <div data-testid="adpages-empty" className="border border-dashed border-zinc-800 rounded-3xl p-12 text-center">
            <div className="text-6xl mb-4">✦</div>
            <h3 className="text-xl font-semibold">No ad pages yet</h3>
            <p className="text-zinc-400 mt-1">Create your first whale-conversion page in under a minute.</p>
            <Link to="/admin/new"><Button className="mt-6 bg-gradient-to-r from-pink-500 to-teal-400 text-black font-bold"><Plus className="w-4 h-4 mr-2" /> Create ad page</Button></Link>
          </div>
        ) : (
          <div data-testid="adpages-list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((x) => (
              <div key={x.id} data-testid={`adpage-card-${x.slug}`} className="group relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950/60 hover:border-pink-500/40 transition-all">
                <div className="aspect-[4/5] bg-gradient-to-br from-pink-500/10 to-teal-500/10 relative overflow-hidden">
                  {x.main_photo ? (
                    <img src={x.main_photo} alt={x.model_name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-600 text-6xl">✦</div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="text-[10px] uppercase tracking-widest text-pink-300">/{x.slug}</div>
                    <div className="text-xl font-bold leading-tight">{x.model_name}</div>
                    <div className="text-xs text-zinc-300 line-clamp-1">{x.tagline || '—'}</div>
                  </div>
                </div>
                <div className="p-3 flex items-center justify-between gap-2 bg-black/40">
                  <div className="flex items-center gap-1">
                    <Link to={`/admin/edit/${x.id}`}>
                      <Button size="sm" variant="ghost" data-testid={`adpage-edit-${x.slug}`} className="text-zinc-300 hover:text-teal-400"><Pencil className="w-4 h-4" /></Button>
                    </Link>
                    <Button size="sm" variant="ghost" onClick={() => onDownload(x)} data-testid={`adpage-download-${x.slug}`} className="text-zinc-300 hover:text-teal-400"><Download className="w-4 h-4" /></Button>
                    <Button size="sm" variant="ghost" onClick={() => copyLink(x.slug)} data-testid={`adpage-copy-${x.slug}`} className="text-zinc-300 hover:text-teal-400"><Copy className="w-4 h-4" /></Button>
                    <a href={`/ad/${x.slug}`} target="_blank" rel="noreferrer">
                      <Button size="sm" variant="ghost" data-testid={`adpage-open-${x.slug}`} className="text-zinc-300 hover:text-teal-400"><ExternalLink className="w-4 h-4" /></Button>
                    </a>
                  </div>
                  <Button size="sm" variant="ghost" onClick={() => onDelete(x.id)} data-testid={`adpage-delete-${x.slug}`} className="text-zinc-400 hover:text-red-400"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        )}
        </>)}
      </main>
    </div>
  );
}
