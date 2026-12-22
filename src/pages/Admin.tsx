import { useEffect, useMemo, useState, type FormEvent } from "react";
import { BookOpen, Check, Gamepad2, LogOut, Plus, Save, Search, Shield, Trash2 } from "lucide-react";
import { STATUS_ORDER, type Atmosphere, type Game, type Status } from "../data/games";
import { characters as starterCharacters, memories as starterMemories, journal as starterJournal, timeline as starterTimeline } from "../data/archive";
import { useArchiveGames } from "../lib/archiveGames";
import { useNav } from "../lib/nav";

const ATMOSPHERES: Atmosphere[] = ["open-world", "horror", "emotional", "racing", "sci-fi", "action", "mystery", "unstarted"];
type EditableGame = Game & { published?: boolean; deleted?: boolean };
type Draft = {
  slug: string; index: string; title: string; genre: string; atmosphere: Atmosphere; year: string; platform: string; status: Status;
  rating: string; cover: string; wide: string; tagline: string; mood: string; synopsis: string;
  beginningTitle: string; beginningBody: string; worldTitle: string; worldBody: string; worldImage: string; worldImageCaption: string;
  storyTitle: string; storyBody: string; storyQuote: string; characters: string; moments: string;
  endingTitle: string; endingBody: string; perspectiveQuote: string; perspectiveBody: string; published: boolean;
};

const emptyDraft = (index: number): Draft => ({
  slug: "", index: String(index).padStart(3, "0"), title: "", genre: "", atmosphere: "open-world", year: String(new Date().getFullYear()), platform: "", status: "Completed",
  rating: "", cover: "", wide: "", tagline: "", mood: "", synopsis: "", beginningTitle: "How it began", beginningBody: "", worldTitle: "The world", worldBody: "", worldImage: "", worldImageCaption: "",
  storyTitle: "The story", storyBody: "", storyQuote: "", characters: "", moments: "", endingTitle: "The ending", endingBody: "", perspectiveQuote: "", perspectiveBody: "", published: false,
});
const toDraft = (game: EditableGame): Draft => ({
  slug: game.slug, index: game.index, title: game.title, genre: game.genre, atmosphere: game.atmosphere, year: String(game.year), platform: game.platform, status: game.status,
  rating: game.rating == null ? "" : String(game.rating), cover: game.cover, wide: game.wide, tagline: game.tagline, mood: game.mood, synopsis: game.synopsis,
  beginningTitle: game.beginning?.title ?? "", beginningBody: game.beginning?.body?.join("\n\n") ?? "", worldTitle: game.world?.title ?? "", worldBody: game.world?.body?.join("\n\n") ?? "",
  worldImage: game.world?.image ?? "", worldImageCaption: game.world?.imageCaption ?? "", storyTitle: game.story?.title ?? "", storyBody: game.story?.body?.join("\n\n") ?? "", storyQuote: game.story?.quote ?? "",
  characters: (game.characters ?? []).map((character) => `${character.name} | ${character.role} | ${character.note}`).join("\n"),
  moments: (game.moments ?? []).map((moment) => `${moment.title} | ${moment.text}`).join("\n"),
  endingTitle: game.ending?.title ?? "", endingBody: game.ending?.body?.join("\n\n") ?? "", perspectiveQuote: game.perspective?.quote ?? "", perspectiveBody: game.perspective?.body?.join("\n\n") ?? "", published: game.published ?? true,
});
async function readApiJson(response: Response) {
  const body = await response.text();
  if (!body.trim()) throw new Error(`Archive API ${response.url} returned an empty response (HTTP ${response.status} ${response.statusText}; ${response.headers.get("content-type") || "no content type"}). A 405 means the request reached a route that rejected its HTTP method before returning JSON.`);
  try { return JSON.parse(body) as Record<string, any>; }
  catch { const contentType = response.headers.get("content-type") || "unknown content type"; throw new Error(`Expected JSON from ${response.url}, but received ${contentType} (HTTP ${response.status}). The request may have fallen through to the SPA page instead of a deployed API function.`); }
}
const paragraphs = (value: string) => value.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean);
const parseRows = (value: string, columns: number) => value.split("\n").map((line) => line.split("|").map((part) => part.trim())).filter((parts) => parts.some(Boolean)).map((parts) => Array.from({ length: columns }, (_, i) => parts[i] ?? ""));
function toGame(draft: Draft): EditableGame {
  const slug = draft.slug.trim() || draft.title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const characters = parseRows(draft.characters, 3).map(([name, role, note]) => ({ name, role, note }));
  const moments = parseRows(draft.moments, 2).map(([title, text]) => ({ title, text }));
  return {
    slug, index: draft.index.trim() || "001", title: draft.title.trim(), genre: draft.genre.trim(), atmosphere: draft.atmosphere, year: Number(draft.year) || new Date().getFullYear(), platform: draft.platform.trim(), status: draft.status,
    ...(draft.rating.trim() ? { rating: Number(draft.rating) } : {}), cover: draft.cover.trim() || "/images/hero.jpg", wide: draft.wide.trim() || draft.cover.trim() || "/images/hero.jpg",
    tagline: draft.tagline.trim(), mood: draft.mood.trim(), synopsis: draft.synopsis.trim(),
    beginning: { title: draft.beginningTitle.trim(), body: paragraphs(draft.beginningBody) },
    world: { title: draft.worldTitle.trim(), body: paragraphs(draft.worldBody), ...(draft.worldImage.trim() ? { image: draft.worldImage.trim(), imageCaption: draft.worldImageCaption.trim() } : {}) },
    story: { title: draft.storyTitle.trim(), body: paragraphs(draft.storyBody), ...(draft.storyQuote.trim() ? { quote: draft.storyQuote.trim() } : {}) },
    characters, moments, ending: { title: draft.endingTitle.trim(), body: paragraphs(draft.endingBody) },
    perspective: { quote: draft.perspectiveQuote.trim(), body: paragraphs(draft.perspectiveBody) }, published: draft.published,
  };
}

const inputClass = "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100 focus:outline-none";
const labelClass = "block text-sm font-medium text-slate-700";
function Field({ label, value, onChange, placeholder = "", type = "text", required = false, min, max }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; type?: string; required?: boolean; min?: number; max?: number }) {
  return <label className={labelClass}>{label}<input className={inputClass} type={type} value={value} min={min} max={max} required={required} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} /></label>;
}
function TextField({ label, value, onChange, placeholder = "", rows = 5 }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string; rows?: number }) {
  return <label className={labelClass}>{label}<textarea className={`${inputClass} resize-y leading-relaxed`} rows={rows} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} /></label>;
}

type ContentKind = "characters" | "memories" | "journal" | "timeline";
const CONTENT_LABELS: Record<ContentKind, string> = { characters: "character", memories: "memory", journal: "journal entry", timeline: "timeline milestone" };
const CONTENT_FIELDS: Record<ContentKind, { key: string; label: string; multiline?: boolean; options?: string[] }[]> = {
  characters: [
    { key: "name", label: "Character name" }, { key: "gameTitle", label: "Game" }, { key: "gameSlug", label: "Game page slug" },
    { key: "role", label: "Role" }, { key: "portrait", label: "Portrait image URL" }, { key: "background", label: "Background", multiline: true },
    { key: "impression", label: "Your impression", multiline: true }, { key: "quote", label: "Quote", multiline: true },
  ],
  memories: [
    { key: "title", label: "Moment title" }, { key: "category", label: "Category", options: ["Most Emotional Moment", "Best Plot Twist", "Most Beautiful Scene", "Best Ending", "Most Epic Battle", "Saddest Moment"] }, { key: "gameTitle", label: "Game" },
    { key: "gameSlug", label: "Game page slug" }, { key: "image", label: "Image URL" }, { key: "caption", label: "Image caption" },
    { key: "description", label: "What happened / why it matters", multiline: true },
  ],
  journal: [
    { key: "title", label: "Entry title" }, { key: "date", label: "Date" }, { key: "gameTitle", label: "Related game (optional)" },
    { key: "gameSlug", label: "Game page slug (optional)" }, { key: "image", label: "Image URL (optional)" },
    { key: "imageCaption", label: "Image caption" }, { key: "body", label: "Entry text · separate paragraphs with blank lines", multiline: true },
  ],
  timeline: [
    { key: "years", label: "Time period / years" }, { key: "title", label: "Milestone title" },
    { key: "gameTitle", label: "Related game (optional)" }, { key: "gameSlug", label: "Game page slug (optional)" },
    { key: "text", label: "Milestone story", multiline: true },
  ],
};
function slugify(value: string) { return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function ContentManager() {
  const [kind, setKind] = useState<ContentKind>("characters");
  const [items, setItems] = useState<Record<string, any>[]>([]);
  const [draft, setDraft] = useState<Record<string, any>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const fields = CONTENT_FIELDS[kind];
  const load = async (type = kind) => {
    const response = await fetch(`/api/admin/content?kind=${encodeURIComponent(type)}`, { credentials: "same-origin" });
    const payload = await readApiJson(response);
    if (!response.ok) throw new Error(payload.error || "Could not load entries.");
    const starter = type === "characters" ? starterCharacters : type === "memories" ? starterMemories : type === "journal" ? starterJournal : starterTimeline;
    const byId = new Map<string, Record<string, any>>();
    starter.forEach((entry) => byId.set(entry.id, entry as unknown as Record<string, any>));
    (payload.entries ?? []).forEach((entry: Record<string, any>) => byId.set(entry.id, entry));
    setItems(Array.from(byId.values()));
  };
  useEffect(() => { load().catch((error) => setMessage(error.message)); setDraft({ published: true }); setSelected(null); }, [kind]);
  const fresh = () => { setSelected(null); setDraft({ published: true }); setMessage(""); };
  const saveContent = async (event: FormEvent) => {
    event.preventDefault(); setBusy(true); setMessage("");
    const title = String(draft.title || draft.name || "").trim();
    const id = String(draft.id || slugify(title));
    const data = { ...draft, id, title: title || String(draft.name || ""), ...(kind === "journal" ? { body: String(draft.body || "").split(/\n\s*\n/).map((p: string) => p.trim()).filter(Boolean) } : {}) };
    try {
      const response = await fetch(`/api/admin/content?kind=${encodeURIComponent(kind)}`, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const payload = await readApiJson(response);
      if (!response.ok) throw new Error(payload.error || "Could not save entry.");
      setDraft(payload.entry); setSelected(id); await load(); setMessage("Saved. Published entries are now available on the site.");
    } catch (error) { setMessage(error instanceof Error ? error.message : "Could not save entry."); }
    finally { setBusy(false); }
  };
  const removeContent = async (id: string) => {
    if (!window.confirm("Remove this entry from the public section?")) return;
    const response = await fetch(`/api/admin/content?kind=${encodeURIComponent(kind)}`, { method: "DELETE", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    if (response.ok) { await load(); fresh(); setMessage("Entry removed from the public section."); }
  };
  return <section className="mt-14 border-t border-slate-200 pt-10">
    <div className="mb-6"><p className="font-mono text-[9px] uppercase tracking-[0.25em] text-amber-800">More archive sections</p><h2 className="mt-2 font-display text-3xl">Other archive sections</h2><p className="mt-2 text-sm text-slate-600">Manage character profiles, memorable moments, journal entries and your About timeline. Images accept a URL; game links use the game page slug.</p></div>
    <div className="mb-5 flex flex-wrap gap-2">{([ ["characters", "Characters"], ["memories", "Memories"], ["journal", "Journal"], ["timeline", "About · timeline"] ] as [ContentKind, string][]).map(([value, label]) => <button key={value} onClick={() => setKind(value)} className={`border px-4 py-2.5 font-mono text-[9px] uppercase tracking-[0.16em] ${kind === value ? "border-amber-600 bg-amber/10 text-amber-800" : "border-slate-200 text-slate-600 hover:border-amber-500"}`}>{label}</button>)}</div>
    <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="border border-slate-200 bg-white p-3"><button onClick={fresh} className="mb-3 flex w-full items-center justify-center gap-2 rounded-lg bg-amber px-3 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-300"><Plus size={13}/>Add {CONTENT_LABELS[kind]}</button><div className="max-h-[460px] space-y-1 overflow-auto">{items.map((item) => <button key={item.id} onClick={() => { setSelected(item.id); setDraft({ ...item, body: Array.isArray(item.body) ? item.body.join("\\n\\n") : item.body }); setMessage(""); }} className={`block w-full border px-3 py-3 text-left ${selected === item.id ? "border-amber-300 bg-amber/5" : "border-transparent hover:border-slate-200"}`}><span className="block truncate font-display text-base">{item.title || item.name}</span><span className="mt-1 block truncate font-mono text-[8px] uppercase text-slate-500">{item.gameTitle || item.category || item.date || "Archive entry"}</span></button>)}</div></aside>
      <form onSubmit={saveContent} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><div className="mb-5 flex items-center justify-between border-b border-slate-200 pb-4"><div><p className="font-mono text-[8px] uppercase tracking-[0.2em] text-amber-800">{selected ? "Edit entry" : "New entry"}</p><p className="mt-1 text-xs text-slate-600">Required: title (or name). ID is generated automatically.</p></div>{selected && <button type="button" onClick={() => removeContent(selected)} className="border border-red-200 px-3 py-2 font-mono text-[8px] uppercase text-red-700">Remove</button>}</div>
      <div className="grid gap-4 sm:grid-cols-2">{fields.map((field) => <label key={field.key} className={`${labelClass} ${field.multiline ? "sm:col-span-2" : ""}`}>{field.label}{field.options ? <select className={inputClass} value={draft[field.key] ?? field.options[0]} onChange={(e) => setDraft({ ...draft, [field.key]: e.target.value })}>{field.options.map((option) => <option key={option}>{option}</option>)}</select> : field.multiline ? <textarea rows={field.key === "body" ? 8 : 4} className={`${inputClass} resize-y`} value={draft[field.key] ?? ""} onChange={(e) => setDraft({ ...draft, [field.key]: e.target.value })}/> : <input className={inputClass} value={draft[field.key] ?? ""} onChange={(e) => setDraft({ ...draft, [field.key]: e.target.value })}/>}</label>)}</div>
      <div className="mt-5 flex flex-wrap gap-5 border border-slate-200 p-4"><label className="flex items-center gap-3"><input type="checkbox" checked={draft.published !== false && draft.deleted !== true} onChange={(e) => setDraft({ ...draft, published: e.target.checked, deleted: false })} className="accent-amber"/><span className="text-sm">Visible on the public site</span></label>{kind !== "journal" && <label className="flex items-center gap-3"><input type="checkbox" checked={Boolean(draft.featured)} onChange={(e) => setDraft({ ...draft, featured: e.target.checked })} className="accent-amber"/><span className="text-sm">Feature this entry</span></label>}</div>
      {message && <p className="mt-4 border border-slate-200 p-3 text-sm text-amber-800">{message}</p>}<button disabled={busy} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-amber px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-300 disabled:opacity-50"><Save size={13}/>{busy ? "Saving…" : "Save entry"}</button></form>
    </div>
  </section>;
}

export default function Admin() {
  const { games } = useArchiveGames();
  const { navigate } = useNav();
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [records, setRecords] = useState<EditableGame[]>([]);
  const [draft, setDraft] = useState<Draft>(() => emptyDraft(games.length + 1));
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [activeArea, setActiveArea] = useState<"games" | "content">("games");

  const allRecords = useMemo(() => {
    const bySlug = new Map<string, EditableGame>();
    games.forEach((game) => bySlug.set(game.slug, game as EditableGame));
    records.forEach((game) => bySlug.set(game.slug, game));
    return Array.from(bySlug.values()).filter((game) => !game.deleted).sort((a, b) => a.title.localeCompare(b.title));
  }, [games, records]);
  const filteredRecords = allRecords.filter((game) => game.title.toLowerCase().includes(query.toLowerCase()) || game.genre.toLowerCase().includes(query.toLowerCase()));

  const loadRecords = async () => {
    const response = await fetch("/api/admin/games", { credentials: "same-origin" });
    if (response.status === 401) { setAuthenticated(false); return; }
    const payload = await readApiJson(response);
    if (!response.ok) throw new Error(payload.error || "Could not load archive records.");
    setRecords(payload.games ?? []);
    setAuthenticated(true);
  };

  useEffect(() => {
    loadRecords().catch(() => {}).finally(() => setChecking(false));
  }, []);

  const update = (key: keyof Draft, value: string | boolean) => setDraft((current) => ({ ...current, [key]: value }));
  const startNew = () => {
    setSelectedSlug(null);
    setDraft(emptyDraft(allRecords.length + 1));
    setNotice("");
    setError("");
  };
  const editRecord = (game: EditableGame) => {
    setSelectedSlug(game.slug);
    setDraft(toDraft(game));
    setNotice("");
    setError("");
  };

  const login = async (event: FormEvent) => {
    event.preventDefault(); setError(""); setChecking(true);
    try {
      const response = await fetch("/api/admin/login", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const payload = await readApiJson(response);
      if (!response.ok) throw new Error(payload.error || "Sign-in failed.");
      setPassword("");
      await loadRecords();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Sign-in failed."); }
    finally { setChecking(false); }
  };

  const save = async (event: FormEvent) => {
    event.preventDefault(); setError(""); setNotice(""); setSaving(true);
    const game = toGame(draft);
    try {
      const response = await fetch("/api/admin/games", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(game) });
      const payload = await readApiJson(response);
      if (!response.ok) throw new Error(payload.error || "Could not save this game.");
      setRecords((current) => [payload.game, ...current.filter((item) => item.slug !== game.slug)]);
      setSelectedSlug(game.slug);
      setDraft(toDraft(payload.game));
      setNotice(game.published ? "Saved and published to the public archive." : "Saved as a draft. It is not visible on the public site yet.");
      window.dispatchEvent(new Event("ss-afterplay-archive-update"));
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not save this game."); }
    finally { setSaving(false); }
  };

  const remove = async () => {
    if (!selectedSlug || !window.confirm(`Hide “${draft.title}” from the public archive?`)) return;
    setError(""); setSaving(true);
    try {
      const response = await fetch(`/api/admin/games/${encodeURIComponent(selectedSlug)}`, { method: "DELETE", credentials: "same-origin" });
      const payload = await readApiJson(response);
      if (!response.ok) throw new Error(payload.error || "Could not remove this entry.");
      setRecords((current) => current.map((record) => record.slug === selectedSlug ? { ...record, deleted: true, published: false } : record));
      startNew();
      setNotice("Entry hidden from the public archive.");
      window.dispatchEvent(new Event("ss-afterplay-archive-update"));
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Could not remove this entry."); }
    finally { setSaving(false); }
  };

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" });
    setAuthenticated(false); setRecords([]); startNew();
  };

  if (checking) return <main className="grid min-h-screen place-items-center bg-slate-50 text-slate-600"><p className="font-mono text-xs uppercase tracking-[0.2em]">Opening the archive desk…</p></main>;

  if (!authenticated) return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-slate-50 px-5 py-12 text-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(217,154,84,0.12),transparent_48%)]" aria-hidden />
      <section className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-200/70 backdrop-blur sm:p-10">
        <button onClick={() => navigate("home")} className="mb-10 font-mono text-[9px] uppercase tracking-[0.22em] text-slate-600 hover:text-amber-800">← Back to the site</button>
        <span className="flex h-12 w-12 items-center justify-center border border-amber-300 text-amber-800"><Shield size={20} /></span>
        <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.28em] text-amber-800">Private workspace</p>
        <h1 className="mt-3 font-display text-4xl text-slate-900">Archive desk</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">Sign in to write, edit and publish the stories in your collection.</p>
        <form onSubmit={login} className="mt-8">
          <Field label="Admin password" value={password} onChange={setPassword} type="password" placeholder="Enter your admin password" required />
          {error && <p role="alert" className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          <button disabled={!password || checking} className="mt-6 inline-flex w-full items-center justify-center gap-3 bg-amber px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-900 transition-colors hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-50">
            {checking ? "Checking…" : "Unlock the archive"}<span aria-hidden>→</span>
          </button>
        </form>
        <p className="mt-6 text-[11px] leading-relaxed text-slate-500">Protected admin session. The password is checked server-side and never stored in this browser.</p>
      </section>
    </main>
  );

  return (
    <main className="min-h-screen bg-[#f5f6f8] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-4 sm:px-7 lg:px-10">
          <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center border border-amber-300 text-amber-800"><BookOpen size={16} /></span><span className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-900">SS AFTERPLAY <span className="text-slate-500">/ ARCHIVE DESK</span></span></div>
          <div className="flex items-center gap-2"><button onClick={() => navigate("home")} className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:border-amber-500 hover:text-slate-900">View site</button><button onClick={logout} className="flex h-9 w-9 items-center justify-center border border-slate-200 text-slate-600 hover:border-amber-500 hover:text-amber-800" aria-label="Sign out"><LogOut size={14} /></button></div>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-7 lg:px-10 lg:py-12">
        <div className="mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="font-mono text-[9px] uppercase tracking-[0.28em] text-amber-800">Personal gaming archive</p><h1 className="mt-3 font-display text-4xl sm:text-5xl">Your archive, <span className="italic text-amber-800">beautifully kept.</span></h1><p className="mt-3 max-w-xl text-sm text-slate-600">Manage the stories, people and moments visitors see on your site.</p></div>
          {activeArea === "games" && <button onClick={startNew} className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-300"><Plus size={14} />New game</button>}
        </div>
        <nav className="mb-8 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">{([["games", "Games & stories"], ["content", "Other content"]] as ["games" | "content", string][]).map(([area, label]) => <button key={area} onClick={() => setActiveArea(area)} className={`rounded-lg border px-4 py-3 text-sm font-semibold tracking-normal transition-colors ${activeArea === area ? "border-amber-600 bg-amber/10 text-amber-800" : "border-slate-200 text-slate-600 hover:border-amber-500 hover:text-slate-900"}`}>{label}</button>)}</nav>

        {activeArea === "games" && <>
        <div className="mb-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[[String(allRecords.length).padStart(2, "0"), "Entries"], [String(allRecords.filter((game) => game.published && !game.deleted).length).padStart(2, "0"), "Published"], [String(allRecords.filter((game) => !game.published && !game.deleted).length).padStart(2, "0"), "Drafts"], ["MONGODB", "Storage"]].map(([value, label]) => <div key={label} className="rounded-xl border border-slate-200 bg-white px-5 py-5 shadow-sm"><p className="font-display text-2xl text-slate-900">{value}</p><p className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-slate-500">{label}</p></div>)}
        </div>

        <div className="grid gap-5 xl:grid-cols-[310px_minmax(0,1fr)]">
          <aside className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-4"><label className="relative block"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find an entry…" className="w-full w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-100 focus:outline-none" /></label><p className="mt-3 font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">Library entries · {filteredRecords.length}</p></div>
            <div className="max-h-[66vh] overflow-y-auto p-2">
              {filteredRecords.map((game) => <button key={game.slug} onClick={() => editRecord(game)} className={`flex w-full items-start gap-3 border p-3 text-left transition-colors ${selectedSlug === game.slug ? "border-amber-300 bg-amber/[0.07]" : "border-transparent hover:border-slate-200 hover:bg-white"}`}><span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-slate-200 text-amber-800"><Gamepad2 size={14} /></span><span className="min-w-0 flex-1"><span className="block truncate font-display text-[15px] text-slate-900">{game.title}</span><span className="mt-1 block truncate font-mono text-[8px] uppercase tracking-[0.14em] text-slate-500">{game.genre || "New entry"}</span></span><span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${game.published ? "bg-amber" : "bg-faint"}`} title={game.published ? "Published" : "Draft"} /></button>)}
              {filteredRecords.length === 0 && <p className="px-4 py-10 text-center font-display italic text-slate-600">No matching entries</p>}
            </div>
          </aside>

          <form onSubmit={save} className="min-w-0 space-y-5">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center"><div><p className="font-mono text-[8px] uppercase tracking-[0.24em] text-amber-800">Entry metadata</p><h2 className="mt-2 font-display text-2xl">{selectedSlug ? "Edit game" : "Create a game"}</h2></div><div className="flex flex-wrap gap-2">{selectedSlug && <button type="button" disabled={saving} onClick={remove} className="inline-flex items-center gap-2 border border-red-200 px-3 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-red-700 hover:bg-red-50"><Trash2 size={12} />Hide entry</button>}<button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-amber px-4 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-300 disabled:opacity-50"><Save size={13} />{saving ? "Saving…" : "Save entry"}</button></div></div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <Field label="Game title" value={draft.title} onChange={(value) => update("title", value)} required placeholder="The name on the box" />
                <Field label="Slug / URL" value={draft.slug} onChange={(value) => update("slug", value)} placeholder="auto-generated-from-title" />
                <Field label="Archive number" value={draft.index} onChange={(value) => update("index", value)} placeholder="001" />
                <Field label="Genre" value={draft.genre} onChange={(value) => update("genre", value)} required placeholder="Narrative adventure" />
                <label className={labelClass}>Atmosphere<select className={inputClass} value={draft.atmosphere} onChange={(event) => update("atmosphere", event.target.value)}>{ATMOSPHERES.map((item) => <option value={item} key={item}>{item}</option>)}</select></label>
                <label className={labelClass}>Play status<select className={inputClass} value={draft.status} onChange={(event) => update("status", event.target.value)}>{STATUS_ORDER.map((item) => <option value={item} key={item}>{item}</option>)}</select></label>
                <Field label="Release year" type="number" min={1970} max={2100} value={draft.year} onChange={(value) => update("year", value)} />
                <Field label="Platform" value={draft.platform} onChange={(value) => update("platform", value)} placeholder="PC, PS5, Switch…" />
                <Field label="Personal rating / 10" type="number" min={0} max={10} value={draft.rating} onChange={(value) => update("rating", value)} placeholder="Optional" />
                <Field label="Cover image path or URL" value={draft.cover} onChange={(value) => update("cover", value)} placeholder="/images/covers/example.jpg" />
                <Field label="Wide artwork path or URL" value={draft.wide} onChange={(value) => update("wide", value)} placeholder="Optional; defaults to cover" />
                <Field label="Short tagline" value={draft.tagline} onChange={(value) => update("tagline", value)} placeholder="One line that stays with you" />
                <Field label="Mood words" value={draft.mood} onChange={(value) => update("mood", value)} placeholder="Quiet · Luminous · Strange" />
              </div>
              <div className="mt-4"><TextField label="Synopsis" value={draft.synopsis} onChange={(value) => update("synopsis", value)} rows={3} placeholder="A short overview for the archive." /></div>
              <label className="mt-5 flex cursor-pointer items-center gap-3 border border-slate-200 bg-slate-50 p-4"><input type="checkbox" checked={draft.published} onChange={(event) => update("published", event.target.checked)} className="h-4 w-4 accent-amber" /><span><span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-900">Publish this entry</span><span className="mt-1 block text-xs text-slate-600">Published entries are merged into the public collection.</span></span></label>
            </section>

            <details className="group rounded-xl border border-slate-200 bg-white shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-7"><div><p className="text-xs font-semibold uppercase tracking-wide text-amber-800">Story chapters</p><h2 className="mt-2 font-display text-2xl text-slate-900">Tell the journey</h2><p className="mt-2 text-sm text-slate-600">Separate paragraphs with a blank line. Spoiler protection remains active.</p></div><span className="shrink-0 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 group-open:hidden">Expand</span><span className="hidden shrink-0 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 group-open:inline-flex">Collapse</span></summary>
              <div className="border-t border-slate-200 p-5 sm:p-7"><div className="grid gap-5 lg:grid-cols-2">
                <div className="space-y-4"><Field label="01 · Beginning title" value={draft.beginningTitle} onChange={(value) => update("beginningTitle", value)} /><TextField label="How the game found you" value={draft.beginningBody} onChange={(value) => update("beginningBody", value)} /><Field label="02 · World title" value={draft.worldTitle} onChange={(value) => update("worldTitle", value)} /><TextField label="The world you explored" value={draft.worldBody} onChange={(value) => update("worldBody", value)} /><Field label="World image URL (optional)" value={draft.worldImage} onChange={(value) => update("worldImage", value)} /><Field label="World image caption" value={draft.worldImageCaption} onChange={(value) => update("worldImageCaption", value)} /></div>
                <div className="space-y-4"><Field label="03 · Story title" value={draft.storyTitle} onChange={(value) => update("storyTitle", value)} /><TextField label="Story chapter · spoiler protected" value={draft.storyBody} onChange={(value) => update("storyBody", value)} /><Field label="Pull quote" value={draft.storyQuote} onChange={(value) => update("storyQuote", value)} /><Field label="04 · Ending title" value={draft.endingTitle} onChange={(value) => update("endingTitle", value)} /><TextField label="The ending · spoiler protected" value={draft.endingBody} onChange={(value) => update("endingBody", value)} /></div>
              </div></div>
            </details>

            <details className="group rounded-xl border border-slate-200 bg-white shadow-sm"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-7"><div><p className="text-xs font-semibold uppercase tracking-wide text-amber-800">People & details</p><h2 className="mt-2 font-display text-2xl text-slate-900">Characters, moments & your perspective</h2><p className="mt-2 text-sm text-slate-600">Add supporting characters and memorable moments for this game.</p></div><span className="shrink-0 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 group-open:hidden">Expand</span><span className="hidden shrink-0 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 group-open:inline-flex">Collapse</span></summary><div className="border-t border-slate-200 p-5 sm:p-7"><div className="grid gap-5 lg:grid-cols-2"><TextField label="Characters · one per line: Name | Role | Note" value={draft.characters} onChange={(value) => update("characters", value)} rows={7} placeholder={'Mira Ellan | The Granddaughter | A brave and curious soul.'} /><TextField label="Memorable moments · one per line: Title | Description" value={draft.moments} onChange={(value) => update("moments", value)} rows={7} placeholder={'The last boat | The scene that stayed with me.'} /><Field label="My perspective · pull quote" value={draft.perspectiveQuote} onChange={(value) => update("perspectiveQuote", value)} /><TextField label="My reflection" value={draft.perspectiveBody} onChange={(value) => update("perspectiveBody", value)} /></div></div></details>

            {(error || notice) && <p role={error ? "alert" : "status"} className={`border px-4 py-3 text-sm ${error ? "border-red-200 bg-red-50 text-red-700" : "border-amber-300 bg-amber-50 text-amber-800"}`}>{error || notice}</p>}
            <div className="flex flex-wrap justify-end gap-3 pb-16"><button type="button" onClick={startNew} className="border border-slate-200 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600 hover:border-amber-500 hover:text-slate-900">Clear form</button><button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-amber px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-300 disabled:opacity-50"><Check size={13} />{saving ? "Saving…" : "Save game entry"}</button></div>
          </form>
        </div>
        </>}
        {activeArea === "content" && <ContentManager />}
      </div>
    </main>
  );
}
