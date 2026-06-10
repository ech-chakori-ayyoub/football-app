"use client";
import { useState } from "react";

const T = {
  bg: "#0A0E1A", surface: "#111827", card: "#1A2235", border: "#1F2D45",
  accent: "#F5A623", red: "#E94560", green: "#22C55E", blue: "#3B82F6",
  purple: "#A855F7", text: "#F0F4FF", muted: "#6B7280", subtle: "#9CA3AF",
};

const EXTRA_CHARS = [
  { id: "referee", label: "🟨 الحكم" },
  { id: "ball",    label: "⚽ الكورة المتكلمة" },
  { id: "trophy",  label: "🏆 كأس العالم" },
  { id: "var",     label: "📺 VAR" },
];

const SCENE_CFG = {
  HOOK:        { color: "#E94560", label: "🔴 HOOK",        bg: "#2A1520" },
  NARRATIVE:   { color: "#3B82F6", label: "🔵 NARRATIVE",   bg: "#111E35" },
  CLIFFHANGER: { color: "#22C55E", label: "🟢 CLIFFHANGER", bg: "#0F2A1A" },
};

function sceneCfg(s) {
  if (s.number === 1) return SCENE_CFG.HOOK;
  if (s.number === 8) return SCENE_CFG.CLIFFHANGER;
  return SCENE_CFG.NARRATIVE;
}

function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button onClick={copy} style={{
      padding: "3px 10px", borderRadius: 6,
      background: copied ? T.green : T.border,
      color: copied ? "#fff" : T.subtle,
      border: "none", cursor: "pointer", fontSize: 11, fontWeight: 600,
    }}>
      {copied ? "✓ Copied" : "Copy"}
    </button>
  );
}

function Field({ icon, label, value, accent }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: accent || T.muted, letterSpacing: 1, textTransform: "uppercase" }}>
          {icon} {label}
        </span>
        <CopyBtn text={value} />
      </div>
      <div style={{
        background: "#0D1525", borderRadius: 8, padding: "10px 14px",
        border: `1px solid ${T.border}`, fontSize: 13, color: T.text,
        lineHeight: 1.65, whiteSpace: "pre-wrap"
      }}>
        {value}
      </div>
    </div>
  );
}

function SceneCard({ scene }) {
  const [open, setOpen] = useState(scene.number <= 2);
  const cfg = sceneCfg(scene);
  return (
    <div style={{
      borderRadius: 12, overflow: "hidden",
      border: `1px solid ${cfg.color}44`,
      marginBottom: 12, background: cfg.bg
    }}>
      <button onClick={() => setOpen(o => !o)} style={{
        width: "100%", display: "flex", justifyContent: "space-between",
        alignItems: "center", padding: "14px 18px",
        background: "transparent", border: "none", cursor: "pointer",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{
            background: cfg.color, color: "#000", borderRadius: 6,
            padding: "2px 10px", fontSize: 11, fontWeight: 800
          }}>SCENE {scene.number}</span>
          <span style={{ color: cfg.color, fontWeight: 700, fontSize: 13 }}>{cfg.label}</span>
        </div>
        <span style={{ color: T.muted, fontSize: 14 }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div style={{ padding: "0 18px 18px" }}>
          <Field icon="📝" label="Description"   value={scene.description}  accent={T.subtle}  />
          <Field icon="🖼️" label="Image Prompt"  value={scene.image_prompt} accent={T.accent}  />
          <Field icon="🎬" label="Video Prompt"  value={scene.video_prompt} accent={T.purple}  />
          <Field icon="🎙️" label="Dialogue / VO" value={scene.dialogue}     accent={T.green}   />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
            {scene.characters.map(c => (
              <span key={c} style={{
                background: T.border, color: T.subtle, borderRadius: 20,
                padding: "2px 10px", fontSize: 11, fontWeight: 600
              }}>👤 {c}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ResultView({ result, team1, team2 }) {
  return (
    <div style={{ color: T.text }}>
      <div style={{
        background: "linear-gradient(135deg, #1A1035, #1A2535)",
        border: `1px solid ${T.purple}55`, borderRadius: 14, padding: 20, marginBottom: 20
      }}>
        <div style={{ fontSize: 11, color: T.purple, fontWeight: 800, letterSpacing: 2, marginBottom: 10 }}>
          🔍 CORE TOPIC
        </div>
        <div style={{ fontSize: 16, fontWeight: 800, color: T.accent, marginBottom: 12 }}>
          {result.story.title}
        </div>
        <Field icon="⚡" label="What Happened"  value={result.core_topic.event}        accent={T.red}    />
        <Field icon="😂" label="Funny Angle"    value={result.core_topic.funny_angle}  accent={T.accent} />
        <Field icon="🚀" label="Why It's Viral" value={result.core_topic.viral_reason} accent={T.green}  />
        <Field icon="📖" label="Story Summary"  value={result.story.summary}           accent={T.subtle} />
      </div>

      <div style={{ fontSize: 11, color: T.muted, fontWeight: 800, letterSpacing: 2, marginBottom: 12 }}>
        🎬 8 SCENES — FULL SCRIPT
      </div>
      {result.scenes.map(s => <SceneCard key={s.number} scene={s} />)}

      <div style={{
        background: T.card, border: `1px solid ${T.accent}44`,
        borderRadius: 14, padding: 20, marginTop: 8
      }}>
        <div style={{ fontSize: 11, color: T.accent, fontWeight: 800, letterSpacing: 2, marginBottom: 14 }}>
          🏁 ENDING PACKAGE
        </div>
        <Field icon="💡" label="Moral Lesson"       value={result.ending.moral}               accent="#F5A623" />
        <Field icon="📱" label="TikTok Title"        value={result.ending.tiktok_title}        accent={T.accent} />
        <Field icon="❓" label="Engagement Question" value={result.ending.engagement_question} accent={T.blue}  />
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 11, color: T.muted, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>
            #️⃣ HASHTAGS
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {result.ending.hashtags.map(h => (
              <span key={h} style={{
                background: "#1A2A1A", color: T.green,
                border: `1px solid ${T.green}44`, borderRadius: 20,
                padding: "4px 12px", fontSize: 12, fontWeight: 600
              }}>{h}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [team1, setTeam1]     = useState("");
  const [team2, setTeam2]     = useState("");
  const [extras, setExtras]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);
  const [error, setError]     = useState("");
  const [progress, setProgress] = useState("");

  const toggleExtra = (id) =>
    setExtras(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const handleGenerate = async () => {
    if (!team1.trim() || !team2.trim()) {
      setError("⚠️  خاصك تكتب اسم الفريقين!");
      return;
    }
    setError(""); setResult(null); setLoading(true);
    setProgress("🔍 كنبحث على حدث تاريخي حقيقي...");
    try {
      setTimeout(() => setProgress("✍️ كنكتب السيناريو والحوارات..."), 3000);
      setTimeout(() => setProgress("🎨 كنبني الـ prompts للصور والفيديو..."), 7000);
      setTimeout(() => setProgress("🏁 كنجهز النهاية والهاشتاقات..."), 12000);

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ team1: team1.trim(), team2: team2.trim(), extraChars: extras }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setResult(data);
    } catch (e) {
      setError("❌ وقع خطأ: " + e.message);
    } finally {
      setLoading(false); setProgress("");
    }
  };

  const inputStyle = {
    width: "100%", boxSizing: "border-box",
    background: "#0D1525", border: `1px solid ${T.border}`,
    borderRadius: 10, padding: "12px 14px",
    color: T.text, fontSize: 15, fontWeight: 700, outline: "none",
  };

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: "'Segoe UI', Arial, sans-serif", paddingBottom: 60 }}>

      {/* HEADER */}
      <div style={{
        background: "linear-gradient(135deg, #0D1525, #1A1035, #0D1525)",
        borderBottom: `1px solid ${T.border}`,
        padding: "28px 24px 20px", textAlign: "center"
      }}>
        <div style={{ fontSize: 11, color: T.accent, fontWeight: 800, letterSpacing: 3, marginBottom: 8 }}>
          🎬 VIRAL FOOTBALL ANIMATION
        </div>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900, color: T.text }}>
          Story Generator
        </h1>
        <p style={{ margin: "8px 0 0", color: T.muted, fontSize: 13 }}>
          عطيني اسم الفريقين — وأنا نعطيك الفيديو كامل 🔥
        </p>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "28px 20px" }}>

        {/* INPUT CARD */}
        <div style={{ background: T.card, borderRadius: 16, border: `1px solid ${T.border}`, padding: 24, marginBottom: 20 }}>

          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 10, alignItems: "center", marginBottom: 20 }}>
            <div>
              <label style={{ display: "block", fontSize: 11, color: T.accent, fontWeight: 700, marginBottom: 6, letterSpacing: 1 }}>
                ⚽ TEAM 1
              </label>
              <input value={team1} onChange={e => setTeam1(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleGenerate()}
                placeholder="مثال: Morocco" style={inputStyle} />
            </div>
            <div style={{
              background: T.border, color: T.muted, borderRadius: 8,
              padding: "8px 12px", fontWeight: 900, fontSize: 14,
              textAlign: "center", marginTop: 22
            }}>VS</div>
            <div>
              <label style={{ display: "block", fontSize: 11, color: T.blue, fontWeight: 700, marginBottom: 6, letterSpacing: 1 }}>
                ⚽ TEAM 2
              </label>
              <input value={team2} onChange={e => setTeam2(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleGenerate()}
                placeholder="مثال: Algeria" style={inputStyle} />
            </div>
          </div>

          {/* Extra chars */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, color: T.subtle, fontWeight: 700, letterSpacing: 1, marginBottom: 10 }}>
              🎭 شخصيات إضافية (اختياري)
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {EXTRA_CHARS.map(c => {
                const on = extras.includes(c.id);
                return (
                  <button key={c.id} onClick={() => toggleExtra(c.id)} style={{
                    padding: "8px 14px", borderRadius: 20,
                    background: on ? T.accent + "22" : T.border,
                    border: `1px solid ${on ? T.accent : T.border}`,
                    color: on ? T.accent : T.subtle,
                    cursor: "pointer", fontSize: 13, fontWeight: 600,
                  }}>
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div style={{
              background: "#2A1015", border: `1px solid ${T.red}55`,
              borderRadius: 8, padding: "10px 14px", color: T.red,
              fontSize: 13, marginBottom: 16
            }}>{error}</div>
          )}

          <button onClick={handleGenerate} disabled={loading} style={{
            width: "100%", padding: "15px",
            background: loading ? T.border : `linear-gradient(135deg, ${T.accent}, #E94560)`,
            border: "none", borderRadius: 12,
            color: loading ? T.muted : "#000",
            fontSize: 16, fontWeight: 900, cursor: loading ? "not-allowed" : "pointer",
          }}>
            {loading ? "⏳ كنولد الفيديو..." : "🚀 ولد السيناريو كامل"}
          </button>

          {loading && progress && (
            <div style={{
              textAlign: "center", color: T.accent, fontSize: 13,
              fontWeight: 600, marginTop: 14, padding: 10,
              background: T.accent + "11", borderRadius: 8,
              border: `1px solid ${T.accent}33`
            }}>
              {progress}
            </div>
          )}
        </div>

        {/* RESULT */}
        {result && (
          <div>
            <div style={{
              display: "flex", alignItems: "center", gap: 10, marginBottom: 18,
              padding: "12px 16px", background: T.green + "15",
              border: `1px solid ${T.green}44`, borderRadius: 10
            }}>
              <span style={{ fontSize: 18 }}>✅</span>
              <div>
                <div style={{ color: T.green, fontWeight: 800, fontSize: 14 }}>
                  {team1} vs {team2} — جاهز!
                </div>
                <div style={{ color: T.subtle, fontSize: 12 }}>
                  كل scene عندها image prompt + video prompt
                </div>
              </div>
            </div>
            <ResultView result={result} team1={team1} team2={team2} />
          </div>
        )}
      </div>
    </div>
  );
}
