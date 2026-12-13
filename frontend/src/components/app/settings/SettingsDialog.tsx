"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { toast } from "@/components/app/Toast";
import { THEME_OPTIONS, useThemePref } from "./ThemeSwitch";

type Tab = "appearance" | "business" | "phone" | "team" | "notifications" | "plan" | "privacy" | "profile";

const I = ({ d, children }: { d?: string; children?: ReactNode }) => (
  <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {d ? <path d={d} /> : children}
  </svg>
);

const TABS: { id: Tab; label: string; icon: ReactNode; group?: string }[] = [
  { id: "business", label: "Business", group: "Workspace", icon: <I d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3" /> },
  { id: "phone", label: "Phone and messaging", icon: <I d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /> },
  { id: "team", label: "Team", icon: <I d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6M12.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0" /> },
  { id: "plan", label: "Plan and usage", icon: <I d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18M16 15h2" /> },
  { id: "privacy", label: "Privacy", icon: <I d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" /> },
  { id: "profile", label: "Your profile", group: "You", icon: <I d="M4 20a8 8 0 0 1 16 0M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0" /> },
  { id: "appearance", label: "Appearance", icon: <I d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.8 1.5-1.5 0-1.2-1-1.5-1-2.5S13.3 15 14.5 15H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01" /> },
  { id: "notifications", label: "Notifications", icon: <I d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0" /> },
];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
const TIMES = Array.from({ length: 33 }, (_, i) => {
  const mins = 6 * 60 + i * 30;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${((h + 11) % 12) + 1}:${m ? "30" : "00"} ${h < 12 ? "AM" : "PM"}`;
});

type Hours = { open: boolean; from: string; to: string };
type Member = { name: string; email: string; role: "Owner" | "Admin" | "Member"; note: string; invited?: boolean };

const INITIAL = {
  businessName: "Harbor & Co",
  businessPhone: "+1 415 555 0100",
  address: "12 Market Street, Downtown",
  website: "harborandco.com",
  timezone: "America/Los_Angeles",
  hours: Object.fromEntries(
    DAYS.map((d) => [d, d === "Sunday" ? { open: false, from: "10:00 AM", to: "4:00 PM" } : d === "Saturday" ? { open: true, from: "10:00 AM", to: "6:00 PM" } : { open: true, from: "9:00 AM", to: "8:00 PM" }]),
  ) as Record<(typeof DAYS)[number], Hours>,
  textBack: true,
  forwardWhen: "busy",
  handovers: "Text message",
  callbacks: "Text and app",
  summary: "8 PM by text",
  weekly: "Email, Monday",
  notifyNew: true,
  notice: true,
  keepFor: "12 months",
  name: "Vinay",
  email: "vinay@harborandco.com",
  phone: "+1 415 555 0148",
  language: "English",
  twoStep: true,
  timeFormat: "12-hour",
  weekStart: "Monday",
};
type Values = typeof INITIAL;

const TEAM: Member[] = [
  { name: "Vinay", email: "vinay@harborandco.com", role: "Owner", note: "You" },
  { name: "Paula Nolan", email: "paula@harborandco.com", role: "Member", note: "Gets hand-overs by text" },
  { name: "Raul Cole", email: "raul@harborandco.com", role: "Member", note: "Invite sent", invited: true },
];

/* Small building blocks */

function Row({ title, hint, children, htmlFor }: { title: string; hint?: string; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="sd-row">
      <div className="sd-rowtext">
        {htmlFor ? <label htmlFor={htmlFor}>{title}</label> : <b>{title}</b>}
        {hint && <span>{hint}</span>}
      </div>
      <div className="sd-rowctl">{children}</div>
    </div>
  );
}

function Switch({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className={`sd-switch${on ? " on" : ""}`} onClick={() => onChange(!on)} />;
}

function Select({ value, options, onChange, label, id }: { value: string; options: string[]; onChange: (v: string) => void; label: string; id?: string }) {
  return (
    <span className="sd-select">
      <select id={id} aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <I d="M6 9l6 6 6-6" />
    </span>
  );
}

function Field({ label, value, onChange, type = "text", id }: { label: string; value: string; onChange: (v: string) => void; type?: string; id: string }) {
  return (
    <div className="sd-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function Meter({ label, used, of }: { label: string; used: number; of?: number }) {
  const pct = of ? Math.min(100, (used / of) * 100) : 12;
  return (
    <div className="sd-meter">
      <div>
        <span>{label}</span>
        <span>
          {used.toLocaleString("en-US")} of {of ? of.toLocaleString("en-US") : "unlimited"}
        </span>
      </div>
      <i>
        <b style={{ width: `${pct}%` }} />
      </i>
    </div>
  );
}

/** Settings, opened from the profile menu or with Cmd+, (Ctrl+, on Windows). Sample data; nothing leaves the browser. */
export default function SettingsDialog() {
  const [tab, setTab] = useState<Tab>("business");
  const [mobileView, setMobileView] = useState<"nav" | "page">("nav");
  const [saved, setSaved] = useState<Values>(INITIAL);
  const [v, setV] = useState<Values>(INITIAL);
  const [team, setTeam] = useState<Member[]>(TEAM);
  const [invite, setInvite] = useState("");
  const [theme, setTheme] = useThemePref();

  const set = <K extends keyof Values>(key: K) => (value: Values[K]) => setV((prev) => ({ ...prev, [key]: value }));
  const setHours = (day: (typeof DAYS)[number], patch: Partial<Hours>) =>
    setV((prev) => ({ ...prev, hours: { ...prev.hours, [day]: { ...prev.hours[day], ...patch } } }));
  const dirty = JSON.stringify(v) !== JSON.stringify(saved);

  // The profile menu's "Plan and usage" opens Settings on that page; "Settings" opens where you left off.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const opener = (e.target as HTMLElement).closest('label[for="ov-set"]');
      if (!opener) return;
      setMobileView(opener.textContent?.includes("Plan") ? "page" : "nav");
      if (opener.textContent?.includes("Plan")) setTab("plan");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const close = () => {
    const none = document.getElementById("ov-none") as HTMLInputElement | null;
    if (none) none.checked = true;
  };
  const save = () => {
    setSaved(v);
    toast("Settings saved");
  };
  const discard = () => setV(saved);
  const go = (t: Tab) => {
    setTab(t);
    setMobileView("page");
  };
  const sendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const email = invite.trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast("Enter an email address to invite");
      return;
    }
    setTeam((t) => [...t, { name: email.split("@")[0], email, role: "Member", note: "Invite sent", invited: true }]);
    setInvite("");
    toast(`Invite sent to ${email}`);
  };

  const current = TABS.find((t) => t.id === tab)!;

  const pages: Record<Tab, { sub: string; body: ReactNode }> = {
    appearance: {
      sub: "How Vegham looks on this device",
      body: (
        <>
          <div className="sd-section">Theme</div>
          <div className="sd-themes" role="radiogroup" aria-label="Theme">
            {THEME_OPTIONS.map(({ value, label }) => (
              <button key={value} type="button" role="radio" aria-checked={theme === value} className={`sd-themecard${theme === value ? " on" : ""}`} onClick={() => setTheme(value)}>
                <span className={`sd-preview ${value}`}>
                  <i />
                  <i />
                </span>
                <span className="sd-themelabel">
                  <span className="sd-radio" />
                  {label}
                </span>
              </button>
            ))}
          </div>
          <p className="sd-note">System follows your computer’s light or dark setting. Changes apply right away.</p>
          <div className="sd-section">Dates and times</div>
          <Row title="Time format">
            <span className="sd-seg" role="radiogroup" aria-label="Time format">
              {["12-hour", "24-hour"].map((o) => (
                <button key={o} type="button" role="radio" aria-checked={v.timeFormat === o} className={v.timeFormat === o ? "on" : undefined} onClick={() => set("timeFormat")(o)}>
                  {o}
                </button>
              ))}
            </span>
          </Row>
          <Row title="Week starts on">
            <Select label="Week starts on" value={v.weekStart} options={["Monday", "Sunday", "Saturday"]} onChange={set("weekStart")} />
          </Row>
        </>
      ),
    },
    business: {
      sub: "What Vegham tells callers about you",
      body: (
        <>
          <div className="sd-grid">
            <Field id="sd-bname" label="Business name" value={v.businessName} onChange={set("businessName")} />
            <Field id="sd-bphone" label="Phone people know" type="tel" value={v.businessPhone} onChange={set("businessPhone")} />
            <Field id="sd-addr" label="Address" value={v.address} onChange={set("address")} />
            <Field id="sd-web" label="Website" value={v.website} onChange={set("website")} />
          </div>
          <Row title="Time zone" htmlFor="sd-tz">
            <Select id="sd-tz" label="Time zone" value={v.timezone} onChange={set("timezone")} options={["America/Los_Angeles", "America/New_York", "Europe/London", "Europe/Berlin", "Asia/Dubai", "Asia/Singapore", "Australia/Sydney"]} />
          </Row>
          <div className="sd-section">Opening hours</div>
          <div className="sd-hours">
            {DAYS.map((d) => {
              const h = v.hours[d];
              return (
                <div key={d} className="sd-day">
                  <Switch label={`Open on ${d}`} on={h.open} onChange={(open) => setHours(d, { open })} />
                  <span className="sd-dayname">{d}</span>
                  {h.open ? (
                    <span className="sd-times">
                      <Select label={`${d} opens`} value={h.from} options={TIMES} onChange={(from) => setHours(d, { from })} />
                      <span>to</span>
                      <Select label={`${d} closes`} value={h.to} options={TIMES} onChange={(to) => setHours(d, { to })} />
                    </span>
                  ) : (
                    <span className="sd-closed">Closed</span>
                  )}
                </div>
              );
            })}
          </div>
          <p className="sd-note">Vegham still answers when you’re closed and offers the next open time.</p>
        </>
      ),
    },
    phone: {
      sub: "Where Vegham answers",
      body: (
        <>
          <Row title="Vegham number" hint="(415) 555 0199">
            <span className="sd-pill good">Working</span>
          </Row>
          <Row title="Forward your calls" hint={`From ${v.businessPhone}`}>
            <Select label="When to forward" value={v.forwardWhen} options={["busy", "always", "after hours"]} onChange={set("forwardWhen")} />
          </Row>
          <Row title="Text messages" hint="(415) 555 0199 · same number as your calls">
            <span className="sd-pill good">On</span>
          </Row>
          <Row title="WhatsApp" hint={`+1 415 555 0132 · ${v.businessName}`}>
            <span className="sd-pill good">Connected</span>
          </Row>
          <Row title="Text back missed calls" hint="By text within seconds">
            <Switch label="Text back missed calls" on={v.textBack} onChange={set("textBack")} />
          </Row>
          <div className="sd-actions">
            <button type="button" className="sd-btn" onClick={() => toast("Add a number: this opens in the full app. This is a preview.")}>
              Add another number
            </button>
          </div>
        </>
      ),
    },
    team: {
      sub: "People who can use Vegham and get hand-overs",
      body: (
        <>
          <form className="sd-invite" onSubmit={sendInvite}>
            <input type="email" placeholder="name@company.com" aria-label="Email to invite" value={invite} onChange={(e) => setInvite(e.target.value)} />
            <button type="submit" className="sd-btn primary">
              Invite
            </button>
          </form>
          <div className="sd-list">
            {team.map((m, i) => (
              <div key={m.email} className="sd-member">
                <span className="sd-av">{m.name[0].toUpperCase()}</span>
                <span className="sd-rowtext">
                  <b>{m.name}</b>
                  <span>
                    {m.email} · {m.note}
                  </span>
                </span>
                {m.role === "Owner" ? (
                  <span className="sd-pill">Owner</span>
                ) : (
                  <>
                    {m.invited && (
                      <button type="button" className="sd-btn" onClick={() => toast(`Invite sent again to ${m.email}`)}>
                        Resend
                      </button>
                    )}
                    <Select
                      label={`Role for ${m.name}`}
                      value={m.role}
                      options={["Admin", "Member", "Remove"]}
                      onChange={(role) => {
                        if (role === "Remove") {
                          setTeam((t) => t.filter((_, j) => j !== i));
                          toast(`${m.name} removed`);
                        } else {
                          setTeam((t) => t.map((x, j) => (j === i ? { ...x, role: role as Member["role"] } : x)));
                          toast(`${m.name} is now ${role === "Admin" ? "an admin" : "a member"}`);
                        }
                      }}
                    />
                  </>
                )}
              </div>
            ))}
          </div>
        </>
      ),
    },
    notifications: {
      sub: "How Vegham reaches you",
      body: (
        <>
          <Row title="Hand-overs" hint="When Vegham needs a person">
            <Select label="Hand-overs" value={v.handovers} options={["Text message", "Text and app", "WhatsApp", "App only", "Email"]} onChange={set("handovers")} />
          </Row>
          <Row title="Call-back requests">
            <Select label="Call-back requests" value={v.callbacks} options={["Text message", "Text and app", "WhatsApp", "App only", "Email"]} onChange={set("callbacks")} />
          </Row>
          <Row title="Daily summary" hint="What Vegham did today">
            <Select label="Daily summary" value={v.summary} options={["6 PM by text", "8 PM by text", "8 PM by email", "Off"]} onChange={set("summary")} />
          </Row>
          <Row title="Weekly insights">
            <Select label="Weekly insights" value={v.weekly} options={["Email, Monday", "Email, Friday", "Off"]} onChange={set("weekly")} />
          </Row>
          <Row title="New people" hint="When someone contacts you for the first time">
            <Switch label="New people" on={v.notifyNew} onChange={set("notifyNew")} />
          </Row>
        </>
      ),
    },
    plan: {
      sub: "Growth · free pilot · 23 days left",
      body: (
        <>
          <div className="sd-plan">
            <div>
              <b>Growth</b>
              <span>$149 a month after the pilot · billed by Stripe</span>
            </div>
            <Link href="/pricing/" className="sd-btn primary" onClick={close}>
              Choose a plan
            </Link>
          </div>
          <div className="sd-section">This month</div>
          <Meter label="Call minutes" used={212} of={500} />
          <Meter label="Text and chat conversations" used={742} of={1500} />
          <Meter label="People remembered" used={1284} />
          <div className="sd-actions">
            <button type="button" className="sd-btn" onClick={() => toast("Invoices: none yet during the pilot")}>
              Invoices
            </button>
          </div>
        </>
      ),
    },
    privacy: {
      sub: "GDPR and local privacy laws: tell people, keep only what you need, forget on request",
      body: (
        <>
          <Row title="Notice at the start of calls" hint="“This call may be recorded and remembered to help you next time.”">
            <Switch label="Notice at the start of calls" on={v.notice} onChange={set("notice")} />
          </Row>
          <Row title="Keep memory for" hint="Then it’s deleted">
            <Select label="Keep memory for" value={v.keepFor} options={["3 months", "6 months", "12 months", "24 months"]} onChange={set("keepFor")} />
          </Row>
          <Row title="“Forget me” requests" hint="2 this month · handled automatically">
            <button type="button" className="sd-btn" onClick={() => toast("2 requests, both completed. This is sample data.")}>
              View
            </button>
          </Row>
          <Row title="Download all data" hint="People, conversations and recordings as a ZIP">
            <button type="button" className="sd-btn" onClick={() => toast("Export started. You’ll get an email when it’s ready.")}>
              Download
            </button>
          </Row>
        </>
      ),
    },
    profile: {
      sub: "Your own account",
      body: (
        <>
          <div className="sd-grid">
            <Field id="sd-name" label="Name" value={v.name} onChange={set("name")} />
            <Field id="sd-email" label="Email" type="email" value={v.email} onChange={set("email")} />
            <Field id="sd-phone" label="Phone" type="tel" value={v.phone} onChange={set("phone")} />
            <div className="sd-field">
              <label htmlFor="sd-lang">Language</label>
              <Select id="sd-lang" label="Language" value={v.language} options={["English", "Español", "Français", "Deutsch", "Português"]} onChange={set("language")} />
            </div>
          </div>
          <Row title="Two-step sign-in" hint="Code by text when you log in on a new device">
            <Switch label="Two-step sign-in" on={v.twoStep} onChange={set("twoStep")} />
          </Row>
          <div className="sd-actions">
            <button type="button" className="sd-btn" onClick={() => toast("Signed out of other devices")}>
              Sign out other devices
            </button>
          </div>
        </>
      ),
    },
  };

  return (
    <div className="ov ov-set sd-wrap" data-view={mobileView}>
      <label htmlFor="ov-none" aria-label="Close settings" className="sd-scrim" />
      <div className="sd popin" role="dialog" aria-modal="true" aria-label="Settings">
        <nav className="sd-nav" aria-label="Settings sections">
          <div className="sd-navhead">
            <b>Settings</b>
            <button type="button" className="sd-icon" aria-label="Close" onClick={close}>
              <I d="M6 6l12 12M18 6L6 18" />
            </button>
          </div>
          {TABS.map((t) => (
            <div key={t.id} style={{ display: "contents" }}>
              {t.group && <div className="sd-group">{t.group}</div>}
              <button type="button" className={`sd-tab${tab === t.id ? " on" : ""}`} aria-current={tab === t.id ? "page" : undefined} onClick={() => go(t.id)}>
                {t.icon}
                {t.label}
              </button>
            </div>
          ))}
        </nav>
        <section className="sd-page">
          <header className="sd-head">
            <button type="button" className="sd-icon sd-back" aria-label="All settings" onClick={() => setMobileView("nav")}>
              <I d="M15 18l-6-6 6-6" />
            </button>
            <div>
              <h2>{current.label}</h2>
              <p>{pages[tab].sub}</p>
            </div>
            <button type="button" className="sd-icon sd-x" aria-label="Close" onClick={close}>
              <I d="M6 6l12 12M18 6L6 18" />
            </button>
          </header>
          <div className="sd-body">{pages[tab].body}</div>
          {dirty && (
            <footer className="sd-foot">
              <span>Unsaved changes</span>
              <button type="button" className="sd-btn" onClick={discard}>
                Discard
              </button>
              <button type="button" className="sd-btn primary" onClick={save}>
                Save changes
              </button>
            </footer>
          )}
        </section>
      </div>
    </div>
  );
}
