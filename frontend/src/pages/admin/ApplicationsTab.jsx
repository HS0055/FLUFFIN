import React, { useEffect, useMemo, useState } from 'react';
import { Loader2, Check, X, Trash2, Mail, MessageCircle, Clock, Filter } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { api, formatApiError } from '../../lib/api';
import { toast } from 'sonner';

const STATUS_COLORS = {
  new: 'text-teal-300 bg-teal-500/10 border-teal-400/30',
  approved: 'text-green-300 bg-green-500/10 border-green-400/30',
  rejected: 'text-zinc-400 bg-zinc-500/10 border-zinc-600/30',
};

const HOURS_LABEL = { part: 'Part-time (2–4h)', steady: 'Steady (4–6h)', full: 'Full-time (6–8h)' };
const GOAL_LABEL = { debt: 'Pay off debt', freedom: 'Financial freedom', luxury: 'Luxury lifestyle', home: 'Buy home/car' };

function fmtDate(iso) {
  try { return new Date(iso).toLocaleString(); } catch { return iso; }
}

export default function ApplicationsTab() {
  const [items, setItems] = useState(null);
  const [filter, setFilter] = useState('all'); // all | new | approved | rejected
  const [busyId, setBusyId] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const load = async () => {
    try {
      const { data } = await api.get('/admin/applications');
      setItems(data);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    if (!items) return null;
    return filter === 'all' ? items : items.filter((x) => x.status === filter);
  }, [items, filter]);

  const counts = useMemo(() => {
    const c = { all: items?.length || 0, new: 0, approved: 0, rejected: 0 };
    (items || []).forEach((x) => { c[x.status] = (c[x.status] || 0) + 1; });
    return c;
  }, [items]);

  const setStatus = async (id, status) => {
    setBusyId(id);
    try {
      const { data } = await api.patch(`/admin/applications/${id}`, { status });
      setItems((list) => list.map((x) => (x.id === id ? data : x)));
      toast.success(`Marked ${status}`);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail) || e.message);
    } finally { setBusyId(null); }
  };

  const del = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    setBusyId(id);
    try {
      await api.delete(`/admin/applications/${id}`);
      setItems((list) => list.filter((x) => x.id !== id));
      toast.success('Application deleted');
    } catch (e) { toast.error(formatApiError(e.response?.data?.detail) || e.message); }
    finally { setBusyId(null); }
  };

  if (items === null) {
    return <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-teal-400" /></div>;
  }

  return (
    <div data-testid="applications-tab">
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold">Model applications</h2>
          <p className="text-zinc-400 text-sm">Qualified leads from the recruitment funnel.</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Filter className="w-4 h-4 text-zinc-500" />
          {['all', 'new', 'approved', 'rejected'].map((s) => (
            <button
              key={s}
              data-testid={`apps-filter-${s}`}
              onClick={() => setFilter(s)}
              className={`px-3 py-1.5 rounded-full border text-xs uppercase tracking-widest font-semibold transition-all ${filter === s ? 'bg-gradient-to-r from-pink-500 to-teal-400 text-black border-transparent' : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-pink-400/50'}`}
            >
              {s} · {counts[s] || 0}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div data-testid="apps-empty" className="border border-dashed border-zinc-800 rounded-3xl p-12 text-center">
          <div className="text-6xl mb-3">✦</div>
          <h3 className="text-xl font-semibold">No applications {filter !== 'all' ? `marked "${filter}"` : 'yet'}</h3>
          <p className="text-zinc-400 text-sm">When a model finishes the 4-step funnel, her application lands here.</p>
        </div>
      ) : (
        <div data-testid="apps-list" className="space-y-3">
          {filtered.map((a) => {
            const openExp = expanded === a.id;
            return (
              <div key={a.id} data-testid={`app-row-${a.id}`} className="rounded-2xl border border-zinc-800 bg-zinc-950/60 overflow-hidden">
                <button onClick={() => setExpanded(openExp ? null : a.id)} className="w-full text-left p-4 md:p-5 flex items-center gap-4 flex-wrap hover:bg-white/5 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500/40 to-teal-500/40 flex items-center justify-center font-bold text-sm">{(a.name || '?').slice(0, 1).toUpperCase()}</div>
                  <div className="flex-1 min-w-[160px]">
                    <div className="font-semibold truncate">{a.name}{a.age ? `, ${a.age}` : ''}</div>
                    <div className="text-xs text-zinc-400 truncate">{a.location || '—'} · {a.language?.toUpperCase()}</div>
                  </div>
                  <div className="text-sm text-zinc-300 min-w-[180px] truncate"><Mail className="w-3.5 h-3.5 inline mr-1 text-zinc-500" />{a.email}</div>
                  <div className="text-xs text-zinc-500 flex items-center gap-1"><Clock className="w-3 h-3" />{fmtDate(a.created_at)}</div>
                  <div className={`px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-bold border ${STATUS_COLORS[a.status] || STATUS_COLORS.new}`}>{a.status}</div>
                </button>

                {openExp && (
                  <div className="px-4 md:px-5 pb-5 pt-1 border-t border-zinc-900 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      {(a.photos || []).length ? (
                        <div className="mb-4">
                          <div className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2">Verification photos</div>
                          <div className="grid grid-cols-3 gap-2">
                            {(a.photos || []).slice(0, 3).map((src, i) => (
                              <a key={i} href={src} target="_blank" rel="noreferrer" data-testid={`app-photo-${a.id}-${i}`} className="group relative aspect-[3/4] rounded-xl overflow-hidden border border-zinc-800 hover:border-teal-400 transition-colors">
                                <img src={src} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : null}
                      <Row label="Hours / goal" value={`${HOURS_LABEL[a.hours] || a.hours || '—'} · ${GOAL_LABEL[a.goal] || a.goal || '—'}`} />
                      <Row label="Socials" value={a.socials || '—'} />
                      <Row label="Contact" value={a.contact || '—'} icon={<MessageCircle className="w-3.5 h-3.5" />} />
                      <Row label="Confirmed" value={[
                        a.age_confirm && '18+',
                        a.english_confirm && 'English',
                        a.webcam_confirm && 'Webcam',
                        a.onlyfans_confirm && 'OnlyFans',
                        a.brand_confirm && 'Long-term brand',
                      ].filter(Boolean).join(' · ') || '—'} />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">Message</div>
                      <div className="text-sm text-zinc-200 whitespace-pre-wrap bg-black/40 border border-zinc-800 rounded-xl p-3 min-h-[100px]">{a.message || '—'}</div>
                      <div className="mt-4 flex items-center gap-2">
                        <Button data-testid={`app-approve-${a.id}`} onClick={() => setStatus(a.id, 'approved')} disabled={busyId === a.id || a.status === 'approved'} className="bg-green-500 hover:bg-green-400 text-black font-bold">
                          <Check className="w-4 h-4 mr-1" /> Approve
                        </Button>
                        <Button data-testid={`app-reject-${a.id}`} onClick={() => setStatus(a.id, 'rejected')} disabled={busyId === a.id || a.status === 'rejected'} variant="outline" className="border-zinc-700 text-zinc-200 hover:bg-zinc-900">
                          <X className="w-4 h-4 mr-1" /> Reject
                        </Button>
                        <Button data-testid={`app-delete-${a.id}`} onClick={() => del(a.id)} disabled={busyId === a.id} variant="ghost" className="text-zinc-500 hover:text-red-400 ml-auto">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Row({ label, value, icon }) {
  return (
    <div className="mb-2">
      <div className="text-[10px] uppercase tracking-widest text-zinc-500">{label}</div>
      <div className="text-sm text-zinc-200 flex items-center gap-1.5">{icon} {value}</div>
    </div>
  );
}
