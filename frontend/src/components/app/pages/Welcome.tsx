// Ported from design board AppWelcome by design/tools/port.py. Sample data is inline.


export default function Welcome() {
  return (
      <main style={{ flex: "1", minWidth: "0", height: "100%", display: "flex", flexDirection: "column", background: "var(--bg)" }}>
        <div className="tb" style={{ height: "60px", flex: "none", display: "flex", alignItems: "center", gap: "8px", padding: "0 20px 0 32px", borderBottom: "1px solid var(--line)", background: "var(--bg)" }}>
          <label htmlFor="ov-nav" className="ibtn mnav" aria-label="Open menu">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16M4 12h16M4 18h16">
              </path>
            </svg>
          </label>
          <h1 style={{ fontSize: "15px", fontWeight: "600", margin: "0" }}>
            {"Welcome"}
          </h1>
          <span style={{ flex: "1" }}>
          </span>
          <span className="smp" style={{ marginRight: "4px" }}>
            {"Sample data"}
          </span>
          <label htmlFor="ov-pal" className="fld" style={{ width: "240px", height: "36px", gap: "8px", color: "var(--mut2)", cursor: "pointer" }}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7">
              </circle>
              <path d="m20 20-3.5-3.5">
              </path>
            </svg>
            <span>
              {"Search"}
            </span>
            <span style={{ marginLeft: "auto", fontSize: "12px", color: "var(--mut2)", border: "1px solid var(--line)", borderRadius: "6px", padding: "0 6px", lineHeight: "18px" }}>
              {"⌘K"}
            </span>
          </label>
          <label htmlFor="ov-notif" className="ibtn" aria-label="Notifications" style={{ position: "relative" }}>
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0">
              </path>
            </svg>
            <span style={{ position: "absolute", top: "7px", right: "8px", width: "7px", height: "7px", borderRadius: "50%", background: "#10B981", boxShadow: "0 0 0 2px var(--bg)" }}>
            </span>
          </label>
        </div>
        <div style={{ flex: "1", minHeight: "0", overflow: "hidden", position: "relative" }} data-s="scroll">
          <div style={{ display: "flex", flexDirection: "column", height: "100%", position: "relative" }}>
            <div style={{ flex: "1", overflow: "hidden", padding: "40px 32px", display: "flex", justifyContent: "center" }} data-s="scroll">
              <div style={{ width: "100%", maxWidth: "760px", display: "flex", flexDirection: "column", gap: "22px" }}>
                <div>
                  <span className="mem">
                    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 12a9 9 0 1 0 3-6.7L3 8">
                      </path>
                      <path d="M3 3v5h5">
                      </path>
                      <path d="M12 7v5l3 2">
                      </path>
                    </svg>
                    {"Your agent is live"}
                  </span>
                  <h1 className="hero" style={{ margin: "14px 0 6px", fontSize: "40px", fontWeight: "400", lineHeight: "1.1" }} data-s="s6">
                    {"Welcome, Vinay. Let’s get your first call answered."}
                  </h1>
                  <p style={{ margin: "0", fontSize: "15px", color: "var(--mut)", lineHeight: "1.55" }}>
                    {"Four steps left. Most people finish in under 10 minutes."}
                  </p>
                </div>
                <div className="rc" style={{ padding: "6px 24px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 0 6px" }}>
                    <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "var(--soft)" }}>
                      <span style={{ display: "block", width: "20%", height: "100%", borderRadius: "3px", background: "var(--good)" }}>
                      </span>
                    </span>
                    <span style={{ fontSize: "13px", color: "var(--mut)" }}>
                      {"1 of 5"}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px 0" }}>
                    <span style={{ width: "30px", height: "30px", borderRadius: "50%", flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "600", background: "var(--goodbg)", color: "var(--good)" }}>
                      <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7">
                        </path>
                      </svg>
                    </span>
                    <span style={{ flex: "1" }}>
                      <b style={{ display: "block", fontWeight: "500", fontSize: "14px", color: "var(--mut)" }}>
                        {"Your number is ready"}
                      </b>
                      <span style={{ fontSize: "13px", color: "var(--mut)" }}>
                        {"(415) 555 0199 · Vegham answers here"}
                      </span>
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                    <span style={{ width: "30px", height: "30px", borderRadius: "50%", flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "600", background: "var(--soft)", color: "var(--mut)" }}>
                      {"2"}
                    </span>
                    <span style={{ flex: "1" }}>
                      <b style={{ display: "block", fontWeight: "500", fontSize: "14px" }}>
                        {"Forward your calls"}
                      </b>
                      <span style={{ fontSize: "13px", color: "var(--mut)" }}>
                        {"On your phone, dial *72 415 555 0199 or forward only when busy: *90…"}
                      </span>
                    </span>
                    <span className="pbtn">
                      {"Show me how"}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                    <span style={{ width: "30px", height: "30px", borderRadius: "50%", flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "600", background: "var(--soft)", color: "var(--mut)" }}>
                      {"3"}
                    </span>
                    <span style={{ flex: "1" }}>
                      <b style={{ display: "block", fontWeight: "500", fontSize: "14px" }}>
                        {"Turn on text messages"}
                      </b>
                      <span style={{ fontSize: "13px", color: "var(--mut)" }}>
                        {"Uses the number customers already call. Takes 2 minutes."}
                      </span>
                    </span>
                    <span className="obtn">
                      {"Connect"}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                    <span style={{ width: "30px", height: "30px", borderRadius: "50%", flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "600", background: "var(--soft)", color: "var(--mut)" }}>
                      {"4"}
                    </span>
                    <span style={{ flex: "1" }}>
                      <b style={{ display: "block", fontWeight: "500", fontSize: "14px" }}>
                        {"Teach it 5 common questions"}
                      </b>
                      <span style={{ fontSize: "13px", color: "var(--mut)" }}>
                        {"Prices, timings, location… we filled 3 from your website"}
                      </span>
                    </span>
                    <span className="obtn">
                      {"Review"}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                    <span style={{ width: "30px", height: "30px", borderRadius: "50%", flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "600", background: "var(--soft)", color: "var(--mut)" }}>
                      {"5"}
                    </span>
                    <span style={{ flex: "1" }}>
                      <b style={{ display: "block", fontWeight: "500", fontSize: "14px" }}>
                        {"Call and hear it"}
                      </b>
                      <span style={{ fontSize: "13px", color: "var(--mut)" }}>
                        {"Call (415) 555 0199 from your phone. Then call again: it will remember you."}
                      </span>
                    </span>
                    <span className="obtn">
                      {"Call now"}
                    </span>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <div className="rc" style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                    <span style={{ width: "44px", height: "44px", borderRadius: "50%", background: "var(--ink)", color: "var(--inkfg)", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 5l12 7-12 7z">
                        </path>
                      </svg>
                    </span>
                    <span>
                      <b style={{ display: "block", fontWeight: "500" }}>
                        {"Hear your greeting"}
                      </b>
                      <span style={{ fontSize: "13px", color: "var(--mut)" }}>
                        {"“Hello, Harbor & Co. How can I help?” · Warm voice"}
                      </span>
                    </span>
                  </div>
                  <div className="rc" style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                    <span style={{ width: "44px", height: "44px", borderRadius: "12px", background: "transparent", color: "#10B981", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none" }}>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 12a9 9 0 1 0 3-6.7L3 8">
                        </path>
                        <path d="M3 3v5h5">
                        </path>
                        <path d="M12 7v5l3 2">
                        </path>
                      </svg>
                    </span>
                    <span>
                      <b style={{ display: "block", fontWeight: "500" }}>
                        {"Memory is on"}
                      </b>
                      <span style={{ fontSize: "13px", color: "var(--mut)" }}>
                        {"Vegham remembers each caller for 12 months. Change in Settings."}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}
