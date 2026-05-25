import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import {
  listEntries,
  saveEntry,
  deleteEntry,
  generateResponse,
} from "@/lib/journal.functions";
import { PERSONAS, getPersona, type Persona } from "@/lib/personas";
import { toast } from "sonner";

export const Route = createFileRoute("/journal")({
  component: JournalPage,
  head: () => ({
    meta: [
      { title: "Journal — Inkwell" },
      { name: "description", content: "Your private journal, answered by the voices of the greats." },
    ],
  }),
});

type Entry = {
  id: string;
  content: string;
  persona_id: string;
  persona_name: string;
  ai_response: string | null;
  created_at: string;
};

function JournalPage() {
  const navigate = useNavigate();
  const fetchEntries = useServerFn(listEntries);
  const fnSave = useServerFn(saveEntry);
  const fnDelete = useServerFn(deleteEntry);
  const fnGenerate = useServerFn(generateResponse);

  const [authChecked, setAuthChecked] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [personaId, setPersonaId] = useState<string>(PERSONAS[0]?.id ?? "kobe");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [showPersonaModal, setShowPersonaModal] = useState(false);
  const [busy, setBusy] = useState(false);
  const feedRef = useRef<HTMLDivElement>(null);

  const persona: Persona = useMemo(() => getPersona(personaId), [personaId]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        navigate({ to: "/auth" });
        return;
      }
      setUserEmail(data.session.user.email ?? "");
      setAuthChecked(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) navigate({ to: "/auth" });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (!authChecked) return;
    fetchEntries().then((rows) => setEntries(rows as Entry[])).catch((e) => toast.error(e.message));
  }, [authChecked, fetchEntries]);

  useEffect(() => {
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight, behavior: "smooth" });
  }, [aiResponse, busy, activeId]);

  const newEntry = () => {
    setActiveId(null);
    setContent("");
    setAiResponse(null);
  };

  const loadEntry = (e: Entry) => {
    setActiveId(e.id);
    setContent(e.content);
    setPersonaId(e.persona_id);
    setAiResponse(e.ai_response);
  };

  const handleSave = async () => {
    if (!content.trim()) return toast.error("Write something first");
    setBusy(true);
    try {
      const row = (await fnSave({
        data: { id: activeId ?? undefined, content, persona_id: personaId },
      })) as Entry;
      setActiveId(row.id);
      setEntries((prev) => [row, ...prev.filter((e) => e.id !== row.id)]);
      toast.success("Saved");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to save");
    } finally {
      setBusy(false);
    }
  };

  const handleGenerate = async () => {
    if (!content.trim()) return toast.error("Write something first");
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    if (words < 10) return toast.error(`Write at least 10 words (${words}/10) before sending`);
    setBusy(true);
    setAiResponse(null);
    try {
      let id = activeId;
      if (!id) {
        const row = (await fnSave({ data: { content, persona_id: personaId } })) as Entry;
        id = row.id;
        setActiveId(id);
        setEntries((prev) => [row, ...prev]);
      } else {
        await fnSave({ data: { id, content, persona_id: personaId } });
      }
      const { response } = await fnGenerate({
        data: { id, content, persona_id: personaId },
      });
      setAiResponse(response);
      setEntries((prev) =>
        prev.map((e) =>
          e.id === id
            ? { ...e, ai_response: response, content, persona_id: personaId, persona_name: persona.name }
            : e,
        ),
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Generation failed");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fnDelete({ data: { id } });
      setEntries((prev) => prev.filter((e) => e.id !== id));
      if (activeId === id) newEntry();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  };

  if (!authChecked) return null;

  const tint = persona.tint;
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background text-foreground">
      {/* TOPBAR */}
      <header className="h-[54px] flex items-center bg-background/95 border-b border-[var(--border)] z-20 shrink-0">
        <Link
          to="/"
          className="w-[252px] h-full hidden md:flex items-center gap-2 px-4 border-r border-[var(--border)] shrink-0"
        >
          <div className="w-6 h-6 rounded-[5px] bg-primary grid place-items-center text-[11px] text-background">✦</div>
          <span className="font-display text-[0.95rem] text-foreground">Inkwell</span>
        </Link>
        <div className="flex-1 flex items-center gap-2.5 px-4 min-w-0">
          <span className="text-[0.72rem] text-muted-foreground whitespace-nowrap">{today}</span>
          <span className="text-[0.55rem] text-muted-foreground">·</span>
          <span className="font-display text-[0.88rem] font-semibold text-foreground truncate">
            {activeId ? "Continuing entry" : "A new page"}
          </span>
        </div>
        <div className="flex items-center gap-1.5 pr-3 shrink-0">
          <button
            onClick={newEntry}
            className="hidden sm:inline-flex h-[30px] px-3 rounded-md text-[0.75rem] text-muted-foreground border border-[var(--border)] hover:border-[var(--input)] hover:text-foreground transition"
          >
            New
          </button>
          <button
            onClick={handleSave}
            disabled={busy}
            className="h-[30px] px-3.5 rounded-md text-[0.75rem] font-semibold bg-primary text-primary-foreground hover:brightness-110 transition disabled:opacity-50"
          >
            Save
          </button>
          <button
            onClick={signOut}
            title={userEmail}
            className="w-7 h-7 rounded-full bg-card border border-[var(--input)] grid place-items-center text-[12px] ml-1 hover:border-primary/50"
          >
            🧑
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* SIDEBAR */}
        <aside className="w-[252px] shrink-0 hidden md:flex flex-col bg-sidebar border-r border-[var(--border)] overflow-hidden">
          <div className="p-3 border-b border-[var(--border)]">
            <button
              onClick={() => setShowPersonaModal(true)}
              className="w-full text-left p-3 rounded-[11px] bg-card relative overflow-hidden border transition"
              style={{ borderColor: `rgba(${tint},0.25)` }}
            >
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: `radial-gradient(ellipse 100% 50% at 50% 0%, rgba(${tint},0.12), transparent 70%)` }}
              />
              <div className="flex items-center gap-2.5 relative">
                <div
                  className="w-9 h-9 rounded-lg grid place-items-center text-[17px] shrink-0 border"
                  style={{ background: `rgba(${tint},0.12)`, borderColor: `rgba(${tint},0.25)` }}
                >
                  {persona.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[0.83rem] font-semibold text-foreground truncate">{persona.name}</div>
                  <div className="text-[0.64rem] truncate" style={{ color: `rgb(${tint})` }}>
                    {persona.role}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[0.6rem] font-medium" style={{ color: `rgb(${tint})` }}>
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ background: `rgb(${tint})`, boxShadow: `0 0 5px rgb(${tint})` }}
                  />
                  Live
                </div>
              </div>
            </button>
            <button
              onClick={() => setShowPersonaModal(true)}
              className="w-full mt-2 py-1.5 rounded-lg border border-dashed border-white/10 text-[0.7rem] text-muted-foreground hover:border-primary hover:text-primary transition"
            >
              ✦ Switch legend
            </button>
          </div>

          {/* streak */}
          <div className="mx-3 mt-3 px-3 py-2 rounded-lg border border-primary/10 flex items-center gap-2"
            style={{ background: "linear-gradient(135deg, rgba(233,185,76,0.06), transparent)" }}>
            <span className="text-[15px]">🔥</span>
            <div className="flex-1">
              <div className="text-[0.8rem] font-semibold text-foreground">{entries.length} entries</div>
              <div className="text-[0.62rem] text-muted-foreground">Keep the streak alive</div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-2 py-3">
            <div className="text-[0.58rem] font-semibold tracking-[0.12em] uppercase text-muted-foreground px-2 mb-1.5">
              Recent
            </div>
            {entries.length === 0 && (
              <div className="text-xs text-muted-foreground px-2 py-3">No entries yet.</div>
            )}
            {entries.map((e) => {
              const ep = getPersona(e.persona_id);
              const on = activeId === e.id;
              return (
                <div
                  key={e.id}
                  onClick={() => loadEntry(e)}
                  className={`group flex items-center gap-2 px-2 py-1.5 rounded-md cursor-pointer mb-px border transition ${
                    on ? "bg-card border-[var(--border)]" : "border-transparent hover:bg-secondary/60"
                  }`}
                >
                  <span className="text-[12px] shrink-0">{ep.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className={`text-[0.77rem] truncate ${on ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                      {e.content.slice(0, 40) || "Untitled"}
                    </div>
                    <div className="text-[0.62rem] text-muted-foreground/70 mt-0.5 flex items-center gap-1">
                      {formatDate(e.created_at)}
                      <span style={{ color: `rgb(${ep.tint})` }}>· {ep.name.split(" ")[0]}</span>
                    </div>
                  </div>
                  <button
                    onClick={(ev) => {
                      ev.stopPropagation();
                      handleDelete(e.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive text-xs"
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-2 border-t border-[var(--border)]">
            <button
              onClick={newEntry}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-primary text-primary-foreground text-[0.77rem] font-semibold hover:brightness-110 transition"
            >
              ✦ New entry
            </button>
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] h-[260px] pointer-events-none z-0 transition-all duration-500"
            style={{ background: `radial-gradient(ellipse, rgba(${tint},0.09), transparent 70%)` }}
          />

          {/* FEED */}
          <div ref={feedRef} className="flex-1 overflow-y-auto pt-12 pb-5 relative z-10">
            <div className="max-w-[620px] w-full mx-auto px-6 flex flex-col">
              <div className="flex items-center gap-2.5 text-[0.62rem] uppercase tracking-[0.08em] text-muted-foreground mb-9 before:content-[''] before:flex-1 before:h-px before:bg-[var(--border)] after:content-[''] after:flex-1 after:h-px after:bg-[var(--border)]">
                {today}
              </div>

              {/* User note */}
              {content.trim() && (
                <div className="flex flex-col items-end mb-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div
                    className="max-w-[480px] w-full font-display italic text-[0.97rem] text-foreground leading-[1.82] bg-secondary rounded-[16px_16px_3px_16px] px-[18px] py-3.5"
                    style={{ fontFamily: '"Lora", serif' }}
                  >
                    {content}
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5 text-[0.6rem] text-muted-foreground">
                    You · just now
                  </div>
                </div>
              )}

              <div className="h-1" />

              {/* AI response or typing */}
              {busy && (
                <div className="flex items-center gap-2.5 mb-8">
                  <div
                    className="w-[30px] h-[30px] rounded-[7px] grid place-items-center text-[14px] border"
                    style={{ background: `rgba(${tint},0.12)`, borderColor: `rgba(${tint},0.25)` }}
                  >
                    {persona.emoji}
                  </div>
                  <div
                    className="border-l-2 px-3.5 py-2 flex gap-1 items-center"
                    style={{ borderColor: `rgb(${tint})` }}
                  >
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full animate-bounce"
                        style={{ background: `rgb(${tint})`, animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                  <span className="text-[0.68rem] text-muted-foreground">{persona.name.split(" ")[0]} is reflecting…</span>
                </div>
              )}

              {aiResponse && !busy && (
                <div className="flex flex-col items-start mb-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-center gap-2 mb-2.5">
                    <div
                      className="w-[30px] h-[30px] rounded-[7px] grid place-items-center text-[15px] border shrink-0"
                      style={{ background: `rgba(${tint},0.12)`, borderColor: `rgba(${tint},0.25)` }}
                    >
                      {persona.emoji}
                    </div>
                    <div>
                      <div className="text-[0.78rem] font-semibold text-foreground leading-tight">{persona.name}</div>
                      <div className="text-[0.63rem] text-muted-foreground">{persona.role}</div>
                    </div>
                    <div
                      className="flex items-center gap-1 text-[0.58rem] font-semibold border rounded-full px-2 py-0.5 ml-1"
                      style={{
                        color: `rgb(${tint})`,
                        background: `rgba(${tint},0.12)`,
                        borderColor: `rgba(${tint},0.25)`,
                      }}
                    >
                      <span
                        className="w-1 h-1 rounded-full animate-pulse"
                        style={{ background: `rgb(${tint})` }}
                      />
                      LIVE
                    </div>
                  </div>
                  <div
                    className="max-w-[480px] w-full border-l-2 pl-4 text-[0.91rem] leading-[1.88] text-foreground/90 [&_strong]:text-foreground [&_strong]:font-semibold [&_em]:text-muted-foreground"
                    style={{ borderColor: `rgb(${tint})`, fontFamily: '"Outfit", sans-serif' }}
                    dangerouslySetInnerHTML={{ __html: aiResponse }}
                  />
                  <div className="flex gap-1.5 mt-2.5 pl-[18px]">
                    <button
                      onClick={handleGenerate}
                      className="text-[0.67rem] text-muted-foreground border border-[var(--border)] px-2.5 py-0.5 rounded-full hover:border-primary hover:text-primary transition"
                    >
                      ↻ Again
                    </button>
                    <button
                      onClick={() => navigator.clipboard.writeText(aiResponse.replace(/<[^>]+>/g, ""))}
                      className="text-[0.67rem] text-muted-foreground border border-[var(--border)] px-2.5 py-0.5 rounded-full hover:border-primary hover:text-primary transition"
                    >
                      ⧉ Copy
                    </button>
                  </div>
                </div>
              )}

              {!aiResponse && !busy && !content.trim() && (
                <div className="text-center py-14">
                  <div className="text-[2.2rem] mb-3">📓</div>
                  <div className="font-display italic text-[1rem] text-muted-foreground mb-1.5" style={{ fontFamily: '"Lora", serif' }}>
                    A blank page is a beginning.
                  </div>
                  <div className="text-[0.78rem] text-muted-foreground/70 leading-[1.7]">
                    Write what's true. <strong style={{ color: `rgb(${tint})` }}>{persona.name.split(" ")[0]}</strong> is listening.
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* INPUT ZONE */}
          <div className="border-t border-[var(--border)] px-5 pt-2.5 pb-3.5 bg-background/95 z-10 shrink-0">
            <div className="max-w-[620px] mx-auto mb-2 flex items-center gap-1.5">
              <span className="text-[0.67rem] text-muted-foreground">Responding as</span>
              <button
                onClick={() => setShowPersonaModal(true)}
                className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5 border transition"
                style={{ background: `rgba(${tint},0.12)`, borderColor: `rgba(${tint},0.25)` }}
              >
                <span className="text-[12px]">{persona.emoji}</span>
                <span className="text-[0.7rem] font-semibold" style={{ color: `rgb(${tint})` }}>
                  {persona.name}
                </span>
                <span className="text-[0.62rem] text-muted-foreground ml-0.5">change</span>
              </button>
            </div>

            <div className="max-w-[620px] mx-auto flex gap-2 items-end">
              <div className="flex-1 bg-secondary border border-[var(--input)] rounded-[13px] px-3.5 py-2.5 flex flex-col gap-2 focus-within:border-primary/40 transition">
                <textarea
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    const el = e.currentTarget;
                    el.style.height = "auto";
                    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      const words = content.trim().split(/\s+/).filter(Boolean).length;
                      if (words < 10) {
                        toast.error(`Write at least 10 words (${words}/10) before sending`);
                        return;
                      }
                      handleGenerate();
                    }
                  }}
                  placeholder="What's stirring in your mind today…"
                  rows={1}
                  className="w-full bg-transparent border-none outline-none resize-none italic text-[0.93rem] text-foreground leading-[1.68] min-h-[46px] max-h-[120px] placeholder:text-muted-foreground/60 placeholder:italic"
                  style={{ fontFamily: '"Lora", serif' }}
                />
                <div className="flex items-center justify-between">
                  <span className="text-[0.61rem] text-muted-foreground">
                    {(() => {
                      const w = content.trim().split(/\s+/).filter(Boolean).length;
                      return `${w}/10 words${w < 10 ? ` · ${10 - w} to go` : " ✓"}`;
                    })()}
                  </span>
                  <span className="text-[0.6rem] text-muted-foreground">
                    <kbd className="bg-card border border-[var(--input)] rounded px-1 py-px text-[0.6rem]">↵</kbd>
                    {" send · "}
                    <kbd className="bg-card border border-[var(--input)] rounded px-1 py-px text-[0.6rem]">⇧↵</kbd>
                    {" newline"}
                  </span>
                </div>
              </div>
              <button
                onClick={handleGenerate}
                disabled={busy || content.trim().split(/\s+/).filter(Boolean).length < 3}
                className="w-[42px] h-[42px] rounded-[11px] bg-primary text-primary-foreground grid place-items-center text-[16px] hover:brightness-110 transition disabled:opacity-40 disabled:cursor-not-allowed self-end"
              >
                {busy ? "…" : "✦"}
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* PERSONA PANEL — slide-over */}
      <div
        onClick={() => setShowPersonaModal(false)}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-md transition-opacity duration-200 ${
          showPersonaModal ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <aside
          onClick={(e) => e.stopPropagation()}
          className={`fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-sidebar border-l border-[var(--input)] flex flex-col z-50 shadow-[-20px_0_50px_rgba(0,0,0,0.4)] transition-transform duration-300 ${
            showPersonaModal ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="px-5 pt-5 pb-3.5 border-b border-[var(--border)] flex items-start justify-between shrink-0">
            <div>
              <div className="font-display text-[1.25rem] font-semibold text-foreground" style={{ fontFamily: '"Lora", serif' }}>
                Choose your voice
              </div>
              <div className="text-[0.75rem] text-muted-foreground mt-1 max-w-[280px] leading-[1.5]">
                Each legend reflects in their own tone. Pick whose perspective you need today.
              </div>
            </div>
            <button
              onClick={() => setShowPersonaModal(false)}
              className="w-7 h-7 bg-card border border-[var(--border)] rounded-md grid place-items-center text-muted-foreground text-xs hover:text-foreground"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 flex flex-col gap-1.5">
            {PERSONAS.map((p) => {
              const sel = personaId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setPersonaId(p.id);
                    setShowPersonaModal(false);
                  }}
                  className={`flex items-center gap-3 bg-card border rounded-[11px] p-3 text-left transition hover:translate-x-0.5 ${
                    sel ? "" : "border-[var(--border)] hover:border-[var(--input)]"
                  }`}
                  style={
                    sel
                      ? { borderColor: `rgb(${p.tint})`, background: `rgba(${p.tint},0.1)` }
                      : undefined
                  }
                >
                  <div
                    className="w-10 h-10 rounded-lg grid place-items-center text-[19px] shrink-0"
                    style={{ background: `rgba(${p.tint},0.12)` }}
                  >
                    {p.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[0.84rem] font-semibold text-foreground">{p.name}</div>
                    <div className="text-[0.67rem] text-muted-foreground mt-0.5 leading-[1.3]">{p.role}</div>
                  </div>
                  {sel ? (
                    <div
                      className="w-[18px] h-[18px] rounded-full grid place-items-center text-[0.58rem] font-bold shrink-0"
                      style={{ background: `rgb(${p.tint})`, color: "#09090e" }}
                    >
                      ✓
                    </div>
                  ) : (
                    <div
                      className="text-[0.57rem] font-bold tracking-wider rounded-full px-2 py-0.5 border shrink-0"
                      style={{
                        background: `rgba(${p.tint},0.12)`,
                        color: `rgb(${p.tint})`,
                        borderColor: `rgba(${p.tint},0.18)`,
                      }}
                    >
                      PICK
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
