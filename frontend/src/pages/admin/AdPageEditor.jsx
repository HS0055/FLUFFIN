import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Upload, Save, Trash2, Eye, Loader2, ImagePlus, X } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { api, formatApiError } from '../../lib/api';
import { toast } from 'sonner';

const DEFAULTS = {
  model_name: '',
  tagline: 'You just got noticed',
  bio: "I've been waiting for someone like you tonight.",
  location: 'near you',
  cta_link: '',
  cta_label: 'Send her a message',
  main_photo: '',
  tease_photos: [],
  viewer_count: 247,
  spots_left: 2,
  slug: '',
};

const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB per image

function readAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}

export default function AdPageEditor() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const nav = useNavigate();
  const [form, setForm] = useState(DEFAULTS);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const mainInput = useRef(null);
  const teaseInput = useRef(null);

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const { data } = await api.get(`/admin/adpages/${id}`);
        setForm({ ...DEFAULTS, ...data });
      } catch (e) { toast.error(formatApiError(e.response?.data?.detail)); }
      finally { setLoading(false); }
    })();
  }, [id, isEdit]);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onPickMain = async (e) => {
    const file = e.target.files?.[0]; if (!file) return;
    if (file.size > MAX_FILE_BYTES) { toast.error('Image too large (max 2MB)'); return; }
    const dataUrl = await readAsDataURL(file);
    set('main_photo', dataUrl);
  };

  const onPickTease = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const urls = [];
    for (const f of files) {
      if (f.size > MAX_FILE_BYTES) { toast.error(`${f.name}: too large (max 2MB)`); continue; }
      urls.push(await readAsDataURL(f));
    }
    set('tease_photos', [...(form.tease_photos || []), ...urls].slice(0, 9));
    e.target.value = '';
  };

  const removeTease = (idx) => {
    set('tease_photos', form.tease_photos.filter((_, i) => i !== idx));
  };

  const onSave = async () => {
    if (!form.model_name.trim()) { toast.error('Model name is required'); return; }
    setSaving(true);
    try {
      const payload = { ...form, viewer_count: Number(form.viewer_count) || 0, spots_left: Number(form.spots_left) || 0 };
      if (isEdit) {
        const { data } = await api.put(`/admin/adpages/${id}`, payload);
        setForm({ ...DEFAULTS, ...data });
        toast.success('Saved');
      } else {
        const { data } = await api.post('/admin/adpages', payload);
        toast.success('Ad page created');
        nav(`/admin/edit/${data.id}`, { replace: true });
      }
    } catch (e) { toast.error(formatApiError(e.response?.data?.detail) || e.message); }
    finally { setSaving(false); }
  };

  const onDownload = async () => {
    if (!isEdit) { toast.error('Save first to download'); return; }
    try {
      const res = await api.get(`/admin/adpages/${id}/html`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'text/html' }));
      const a = document.createElement('a');
      a.href = url; a.download = `${form.slug || 'adpage'}.html`;
      document.body.appendChild(a); a.click(); a.remove();
      window.URL.revokeObjectURL(url);
    } catch (e) { toast.error(formatApiError(e.response?.data?.detail)); }
  };

  if (loading) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-teal-400" /></div>;
  }

  const previewSrc = isEdit ? `${process.env.REACT_APP_BACKEND_URL}/api/public/adpages/${form.slug}/html` : '';

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-20 backdrop-blur-xl bg-black/70 border-b border-pink-500/15">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <Link to="/admin">
            <Button variant="ghost" className="text-zinc-300 hover:text-teal-400"><ArrowLeft className="w-4 h-4 mr-2" /> Back</Button>
          </Link>
          <div className="text-sm text-zinc-400">{isEdit ? `Editing /${form.slug}` : 'New ad page'}</div>
          <div className="flex items-center gap-2">
            {isEdit && (
              <Button onClick={onDownload} variant="outline" data-testid="adpage-download-btn" className="border-zinc-700 text-zinc-200 hover:bg-teal-500/10 hover:border-teal-400">Download HTML</Button>
            )}
            <Button onClick={onSave} disabled={saving} data-testid="adpage-save-btn" className="bg-gradient-to-r from-pink-500 to-teal-400 text-black font-bold">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : (<><Save className="w-4 h-4 mr-2" />Save</>)}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_500px] gap-8">
        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold mb-4">Model details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Model display name *">
                <Input data-testid="field-model-name" value={form.model_name} onChange={(e) => set('model_name', e.target.value)} placeholder="Sofia" className="bg-zinc-950 border-zinc-800 text-white" />
              </Field>
              <Field label="Location">
                <Input data-testid="field-location" value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="near you" className="bg-zinc-950 border-zinc-800 text-white" />
              </Field>
              <Field label="Tagline / hook">
                <Input data-testid="field-tagline" value={form.tagline} onChange={(e) => set('tagline', e.target.value)} placeholder="You just got noticed" className="bg-zinc-950 border-zinc-800 text-white" />
              </Field>
              <Field label="Slug (URL)">
                <Input data-testid="field-slug" value={form.slug || ''} onChange={(e) => set('slug', e.target.value)} placeholder="auto from name" className="bg-zinc-950 border-zinc-800 text-white" />
              </Field>
              <Field label="Personal message (1–2 lines)" full>
                <Textarea data-testid="field-bio" value={form.bio} onChange={(e) => set('bio', e.target.value)} rows={2} className="bg-zinc-950 border-zinc-800 text-white" />
              </Field>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Call to action</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="CTA link (OnlyFans / Telegram / WhatsApp / Chat URL)" full>
                <Input data-testid="field-cta-link" value={form.cta_link} onChange={(e) => set('cta_link', e.target.value)} placeholder="https://onlyfans.com/..." className="bg-zinc-950 border-zinc-800 text-white" />
              </Field>
              <Field label="CTA button text">
                <Input data-testid="field-cta-label" value={form.cta_label} onChange={(e) => set('cta_label', e.target.value)} placeholder="Send her a message" className="bg-zinc-950 border-zinc-800 text-white" />
              </Field>
              <Field label="Live viewer count (initial)">
                <Input data-testid="field-viewer-count" type="number" min={0} value={form.viewer_count} onChange={(e) => set('viewer_count', e.target.value)} className="bg-zinc-950 border-zinc-800 text-white" />
              </Field>
              <Field label="Scarcity: spots left">
                <Input data-testid="field-spots-left" type="number" min={0} value={form.spots_left} onChange={(e) => set('spots_left', e.target.value)} className="bg-zinc-950 border-zinc-800 text-white" />
              </Field>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4">Photos</h2>
            <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-zinc-400 mb-2">Hero photo</div>
                <div
                  onClick={() => mainInput.current?.click()}
                  className="aspect-[4/5] rounded-2xl border border-dashed border-zinc-700 hover:border-teal-400 bg-zinc-950 cursor-pointer flex items-center justify-center overflow-hidden transition-colors"
                  data-testid="main-photo-drop"
                >
                  {form.main_photo ? (
                    <img src={form.main_photo} alt="main" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center text-zinc-500"><ImagePlus className="w-8 h-8 mx-auto mb-2" /><div className="text-xs">Click to upload</div></div>
                  )}
                </div>
                <input ref={mainInput} data-testid="main-photo-input" type="file" accept="image/*" onChange={onPickMain} className="hidden" />
                {form.main_photo ? (
                  <button onClick={() => set('main_photo', '')} className="mt-2 text-xs text-zinc-400 hover:text-red-400 flex items-center gap-1" data-testid="main-photo-remove"><Trash2 className="w-3 h-3" /> Remove</button>
                ) : null}
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-zinc-400 mb-2">Tease photos (blurred in ad) — up to 9</div>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                  {(form.tease_photos || []).map((src, i) => (
                    <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-zinc-800 group">
                      <img src={src} alt="" className="w-full h-full object-cover" />
                      <button onClick={() => removeTease(i)} data-testid={`tease-remove-${i}`} className="absolute top-1 right-1 bg-black/70 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-3 h-3" /></button>
                    </div>
                  ))}
                  {(form.tease_photos || []).length < 9 && (
                    <button
                      onClick={() => teaseInput.current?.click()}
                      data-testid="tease-add-btn"
                      className="aspect-square rounded-xl border border-dashed border-zinc-700 hover:border-teal-400 flex items-center justify-center text-zinc-500 hover:text-teal-400 transition-colors"
                    >
                      <Upload className="w-5 h-5" />
                    </button>
                  )}
                </div>
                <input ref={teaseInput} data-testid="tease-input" type="file" accept="image/*" multiple onChange={onPickTease} className="hidden" />
              </div>
            </div>
          </div>
        </section>

        <aside className="lg:sticky lg:top-24 self-start">
          <div className="flex items-center gap-2 mb-3 text-zinc-400">
            <Eye className="w-4 h-4" /> <span className="text-xs uppercase tracking-widest">Live preview</span>
          </div>
          <div className="rounded-[32px] border-[6px] border-zinc-900 bg-black overflow-hidden shadow-2xl" data-testid="adpage-preview-frame">
            {isEdit && form.slug ? (
              <iframe
                key={form.updated_at || form.slug}
                src={previewSrc}
                title="preview"
                className="w-full h-[720px] bg-black"
              />
            ) : (
              <div className="h-[720px] flex items-center justify-center text-zinc-500 text-sm px-6 text-center">
                Save the ad page to see the live preview here.
              </div>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}

function Field({ label, children, full }) {
  return (
    <div className={full ? 'md:col-span-2' : ''}>
      <div className="text-xs uppercase tracking-widest text-zinc-400 mb-1">{label}</div>
      {children}
    </div>
  );
}
