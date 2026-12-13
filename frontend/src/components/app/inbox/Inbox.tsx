"use client";

// The conversations screen: a working demo inbox (no backend). Pick a conversation, filter and search the list,
// reply, send Vegham's suggested reply, hand a conversation back to Vegham, mark it done, and open Memory
// only when you want it.
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "@/components/app/Toast";
import { CONVERSATIONS, type Conversation, type Message } from "./data";
import { BackIcon, BookIcon, CheckIcon, CloseIcon, MemoryIcon, PauseIcon, PhoneIcon, PlayIcon, PlusIcon, SearchIcon, SendIcon, TextIcon, WhatsAppIcon } from "./icons";

type Filter = "all" | "calls" | "messages" | "needs";

const CHANNEL_LABEL = { call: "Phone call", text: "Text message", whatsapp: "WhatsApp" } as const;

function ChannelBadge({ channel }: { channel: Conversation["channel"] }) {
  return (
    <span className="ib-badge" aria-label={CHANNEL_LABEL[channel]}>
      {channel === "call" ? <PhoneIcon size={10} /> : channel === "text" ? <TextIcon size={10} /> : <WhatsAppIcon size={11} />}
    </span>
  );
}

function Avatar({ c, size = 36 }: { c: Conversation; size?: number }) {
  return (
    <span style={{ position: "relative", flex: "none" }}>
      <span className="ib-av" style={{ width: size, height: size, fontSize: size * 0.4 }}>
        {c.initial}
      </span>
      <ChannelBadge channel={c.channel} />
    </span>
  );
}

/** Message text with the part Vegham took from memory underlined. */
function Remembered({ text, part }: { text: string; part?: string }) {
  if (!part || !text.includes(part)) return <>{text}</>;
  const i = text.indexOf(part);
  return (
    <>
      {text.slice(0, i)}
      <span className="ib-mem" title="From memory">
        {part}
      </span>
      {text.slice(i + part.length)}
    </>
  );
}

export default function Inbox({ initial = "maya" }: { initial?: string }) {
  const [items, setItems] = useState<Conversation[]>(CONVERSATIONS);
  const [selected, setSelected] = useState(initial);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [memoryOpen, setMemoryOpen] = useState(false);
  const [mobileThread, setMobileThread] = useState(false);
  const [draft, setDraft] = useState("");
  const [playing, setPlaying] = useState(false);
  const threadEnd = useRef<HTMLDivElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);

  const conv = items.find((c) => c.id === selected) ?? items[0];
  const needsCount = items.filter((c) => c.status === "needs").length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((c) => {
      if (filter === "calls" && c.channel !== "call") return false;
      if (filter === "messages" && c.channel === "call") return false;
      if (filter === "needs" && c.status !== "needs") return false;
      if (q && !`${c.name} ${c.preview}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, filter, query]);

  useEffect(() => {
    threadEnd.current?.scrollIntoView({ block: "end" });
  }, [selected, conv.messages.length]);

  useEffect(() => {
    setDraft("");
    setPlaying(false);
  }, [selected]);

  const update = (id: string, change: (c: Conversation) => Conversation) => setItems((all) => all.map((c) => (c.id === id ? change(c) : c)));

  const send = (text: string) => {
    const body = text.trim();
    if (!body) return;
    update(conv.id, (c) => ({
      ...c,
      status: c.status === "needs" ? "open" : c.status,
      handover: undefined,
      suggested: undefined,
      preview: `You: ${body}`,
      time: "now",
      messages: [...c.messages, { from: "you", text: body, time: "now" }],
    }));
    setDraft("");
    toast(conv.channel === "call" ? "Note saved" : `Sent to ${conv.name} by ${conv.channel === "text" ? "text" : "WhatsApp"}`);
  };

  const letVeghamContinue = () => {
    update(conv.id, (c) => ({
      ...c,
      status: "open",
      handover: undefined,
      messages: [...c.messages, { from: "event", text: "You let Vegham continue this conversation", time: "now" }],
    }));
    toast("Vegham will carry on from here");
  };

  const markDone = () => {
    const done = conv.status !== "done";
    update(conv.id, (c) => ({ ...c, status: done ? "done" : "open", handover: undefined }));
    toast(done ? `Marked ${conv.name} as done` : "Moved back to open");
  };

  const open = (id: string) => {
    setSelected(id);
    setMobileThread(true);
  };

  const groups: { title: string; list: Conversation[] }[] = [
    { title: "Needs you", list: visible.filter((c) => c.status === "needs") },
    { title: "Today", list: visible.filter((c) => c.status !== "needs" && c.group === "today") },
    { title: "Earlier", list: visible.filter((c) => c.status !== "needs" && c.group === "earlier") },
  ];

  const filters: { id: Filter; label: string; count?: number }[] = [
    { id: "all", label: "All" },
    { id: "calls", label: "Calls" },
    { id: "messages", label: "Messages" },
    { id: "needs", label: "Needs you", count: needsCount },
  ];

  return (
    <main style={{ flex: "1", minWidth: "0", height: "100%", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
      <div className="tb" style={{ height: "60px", flex: "none", display: "flex", alignItems: "center", gap: "8px", padding: "0 20px 0 32px", borderBottom: "1px solid var(--line)", background: "var(--bg)" }}>
        <label htmlFor="ov-nav" className="ibtn mnav" aria-label="Open menu">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </label>
        <h1 style={{ fontSize: "15px", fontWeight: "600", margin: "0" }}>Conversations</h1>
        <span style={{ flex: "1" }} />
        <span className="smp" style={{ marginRight: "4px" }}>
          Sample data
        </span>
        <label htmlFor="ov-pal" className="fld" style={{ width: "240px", height: "36px", gap: "8px", color: "var(--mut2)", cursor: "pointer" }}>
          <SearchIcon size={18} />
          <span>Search</span>
          <span className="kbd-k" style={{ marginLeft: "auto", fontSize: "12px", color: "var(--mut2)", border: "1px solid var(--line)", borderRadius: "6px", padding: "0 6px", lineHeight: "18px" }}>
            ⌘K
          </span>
        </label>
        <label htmlFor="ov-notif" className="ibtn" aria-label="Notifications" style={{ position: "relative" }}>
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0" />
          </svg>
          <span style={{ position: "absolute", top: "7px", right: "8px", width: "7px", height: "7px", borderRadius: "50%", background: "#10B981", boxShadow: "0 0 0 2px var(--bg)" }} />
        </label>
      </div>

      <div className="ib" data-view={mobileThread ? "thread" : "list"} data-memory={memoryOpen ? "open" : "closed"}>
        {/* the list */}
        <section className="ib-list" aria-label="Conversations">
          <div className="ib-listhead">
            <label className="ib-search">
              <SearchIcon size={16} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search conversations" aria-label="Search conversations" />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="ib-x">
                  <CloseIcon size={14} />
                </button>
              )}
            </label>
            <div className="ib-filters" role="tablist" aria-label="Filter">
              {filters.map((f) => (
                <button key={f.id} type="button" role="tab" aria-selected={filter === f.id} className={filter === f.id ? "ib-chip on" : "ib-chip"} onClick={() => setFilter(f.id)}>
                  {f.label}
                  {f.count ? <span className="ib-count">{f.count}</span> : null}
                </button>
              ))}
            </div>
          </div>
          <div className="ib-scroll">
            {groups.map((g) =>
              g.list.length ? (
                <div key={g.title}>
                  <div className="ib-group">{g.title}</div>
                  {g.list.map((c) => (
                    <button key={c.id} type="button" className={c.id === conv.id ? "ib-row on" : "ib-row"} onClick={() => open(c.id)} aria-current={c.id === conv.id}>
                      {c.status === "needs" && <span className="ib-flag" aria-label="Needs you" />}
                      <Avatar c={c} size={34} />
                      <span className="ib-rowtext">
                        <span className="ib-rowtop">
                          <b>{c.name}</b>
                          <span className={c.status === "needs" ? "ib-time warn" : "ib-time"}>{c.status === "done" ? "Done" : c.time}</span>
                        </span>
                        <span className="ib-preview">{c.preview}</span>
                      </span>
                    </button>
                  ))}
                </div>
              ) : null,
            )}
            {!visible.length && <p className="ib-empty">No conversations match.</p>}
          </div>
        </section>

        {/* the conversation */}
        <section className="ib-thread" aria-label={`Conversation with ${conv.name}`}>
          <header className="ib-head">
            <button type="button" className="ibtn ib-back" onClick={() => setMobileThread(false)} aria-label="Back to conversations">
              <BackIcon size={18} />
            </button>
            <Avatar c={conv} size={38} />
            <span style={{ minWidth: 0, flex: 1 }}>
              <span className="ib-name">
                {conv.name}
                {conv.tag && <span className="ib-tag">{conv.tag}</span>}
              </span>
              <span className="ib-contact">{conv.contact}</span>
            </span>
            <button type="button" className={memoryOpen ? "obtn ib-memtoggle on" : "obtn ib-memtoggle"} onClick={() => setMemoryOpen((v) => !v)} aria-pressed={memoryOpen}>
              <MemoryIcon size={15} />
              Memory
            </button>
            {conv.channel === "call" && (
              <button type="button" className="obtn" onClick={() => toast(`Calling ${conv.name}… (demo)`)}>
                <PhoneIcon size={15} />
                <span className="ib-hide-s">Call back</span>
              </button>
            )}
            <button type="button" className={conv.status === "done" ? "pbtn" : "obtn"} onClick={markDone}>
              <CheckIcon size={15} />
              <span className="ib-hide-s">{conv.status === "done" ? "Done" : "Mark done"}</span>
            </button>
          </header>

          <div className="ib-body">
            {conv.handover && (
              <div className="ib-banner">
                <span>
                  <b>Handed to you.</b> {conv.handover}
                </span>
                <button type="button" className="obtn" onClick={letVeghamContinue}>
                  Let Vegham continue
                </button>
              </div>
            )}
            {conv.gap && (
              <div className="ib-banner soft">
                <span>{conv.gap}</span>
                <Link href="/app/agent/knowledge/" className="obtn">
                  <BookIcon size={15} />
                  Teach Vegham
                </Link>
              </div>
            )}
            {conv.call && (
              <div className="ib-call">
                <div className="ib-calltop">
                  <span className="ib-label">Call summary</span>
                  {conv.call.outcome && <span className="ib-pill good">{conv.call.outcome}</span>}
                </div>
                <p>{conv.call.summary}</p>
                <div className="ib-player">
                  <button type="button" className="ib-play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause recording" : "Play recording"}>
                    {playing ? <PauseIcon size={14} /> : <PlayIcon size={14} />}
                  </button>
                  <span className={playing ? "ib-wave playing" : "ib-wave"} aria-hidden="true">
                    {Array.from({ length: 36 }, (_, i) => (
                      <i key={i} style={{ height: `${6 + ((i * 37) % 17)}px` }} />
                    ))}
                  </span>
                  <span className="ib-dur">{conv.call.length}</span>
                </div>
              </div>
            )}
            {conv.call && <div className="ib-label" style={{ marginTop: 8 }}>Transcript</div>}

            {conv.messages.map((m: Message, i) =>
              m.from === "event" ? (
                <div key={i} className="ib-event">
                  {m.text} · {m.time}
                </div>
              ) : (
                <div key={i} className={m.from === "customer" ? "ib-msg in" : "ib-msg out"}>
                  <div className="ib-who">{m.from === "customer" ? conv.name.split(" ")[0] : m.from === "you" ? "You" : "Vegham"}</div>
                  <div className={m.from === "you" ? "ib-bubble you" : "ib-bubble"}>
                    <Remembered text={m.text} part={"remembered" in m ? m.remembered : undefined} />
                  </div>
                  <div className="ib-meta">
                    {m.time}
                    {"note" in m && m.note ? ` · ${m.note}` : ""}
                  </div>
                </div>
              ),
            )}
            <div ref={threadEnd} />
          </div>

          <footer className="ib-foot">
            {conv.suggested && (
              <div className="ib-suggest">
                <div className="ib-label">Suggested reply · from your prices and {conv.name.split(" ")[0]}’s history</div>
                <p>{conv.suggested}</p>
                <div style={{ display: "flex", gap: 8 }}>
                  <button type="button" className="pbtn" onClick={() => send(conv.suggested ?? "")}>
                    Send
                  </button>
                  <button
                    type="button"
                    className="obtn"
                    onClick={() => {
                      setDraft(conv.suggested ?? "");
                      composer.current?.focus();
                    }}
                  >
                    Edit
                  </button>
                </div>
              </div>
            )}
            <form
              className="ib-compose"
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
            >
              <textarea
                ref={composer}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(draft);
                  }
                }}
                rows={1}
                placeholder={conv.channel !== "call" ? `Reply to ${conv.name.split(" ")[0]}… Vegham pauses while you write` : `Add a note for ${conv.name.split(" ")[0]}…`}
                aria-label="Your reply"
              />
              <button type="submit" className="pbtn" disabled={!draft.trim()} aria-label="Send">
                <SendIcon size={15} />
              </button>
            </form>
            {conv.replyWindow && <div className="ib-window">{conv.replyWindow}</div>}
          </footer>
        </section>

        {/* memory, only when asked for */}
        {memoryOpen && (
          <aside className="ib-memory" aria-label={`What Vegham remembers about ${conv.name}`}>
            <div className="ib-memhead">
              <b>
                <MemoryIcon size={15} /> Memory
              </b>
              <button type="button" className="ibtn" onClick={() => setMemoryOpen(false)} aria-label="Close memory">
                <CloseIcon size={16} />
              </button>
            </div>
            <div className="ib-label">Knew before answering</div>
            {conv.knew.length ? (
              <ul className="ib-facts">
                {conv.knew.map((f) => (
                  <li key={f}>
                    <CheckIcon size={14} />
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="ib-muted">Nothing yet: first time talking.</p>
            )}
            <div className="ib-label">Learned this time</div>
            <ul className="ib-facts learned">
              {conv.learned.map((f) => (
                <li key={f}>
                  <PlusIcon size={14} />
                  {f}
                </li>
              ))}
            </ul>
            {conv.profile ? (
              <Link href={conv.profile} className="obtn" style={{ alignSelf: "flex-start" }}>
                Open full memory
              </Link>
            ) : (
              <button type="button" className="obtn" style={{ alignSelf: "flex-start" }} onClick={() => toast("Only Ryan Mitchell’s full page is filled in for this demo")}>
                Open full memory
              </button>
            )}
          </aside>
        )}
      </div>
    </main>
  );
}
