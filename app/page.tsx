/* eslint-disable @next/next/no-page-custom-font */
"use client";
import { useEffect, useMemo, useState } from "react";

type AttemptsState = {
  dateKey: string;
  count: number;
};

function getTodayKey(): string {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const DAILY_FREE_LIMIT = 3;

export default function HomePage() {
  const [attempts, setAttempts] = useState<AttemptsState>({ dateKey: getTodayKey(), count: 0 });

  useEffect(() => {
    try {
      const raw = localStorage.getItem("agentic.freeAttempts");
      const parsed = raw ? (JSON.parse(raw) as AttemptsState) : null;
      const today = getTodayKey();
      if (parsed && parsed.dateKey === today) {
        setAttempts(parsed);
      } else {
        const fresh: AttemptsState = { dateKey: today, count: 0 };
        localStorage.setItem("agentic.freeAttempts", JSON.stringify(fresh));
        setAttempts(fresh);
      }
    } catch {
      // ignore storage issues
    }
  }, []);

  const remaining = useMemo(() => Math.max(DAILY_FREE_LIMIT - attempts.count, 0), [attempts.count]);

  const handleTry = () => {
    const today = getTodayKey();
    setAttempts(prev => {
      const nextCount = prev.dateKey === today ? Math.min(prev.count + 1, DAILY_FREE_LIMIT) : 1;
      const next: AttemptsState = { dateKey: today, count: nextCount };
      try {
        localStorage.setItem("agentic.freeAttempts", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <main style={{ maxWidth: 920, margin: "0 auto", padding: "48px 20px" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Agentic</h1>
        <span style={{ opacity: 0.75 }}>Offre & essais</span>
      </header>

      <section style={{ background: "linear-gradient(135deg,#131a34,#0e1530)", border: "1px solid #1c2752", borderRadius: 16, padding: 24, boxShadow: "0 6px 24px rgba(0,0,0,0.35)" }}>
        <h2 style={{ marginTop: 0, fontSize: 24 }}>Est-ce gratuit ?</h2>
        <p style={{ lineHeight: 1.7, marginTop: 8 }}>
          Oui. L?utilisation de cette application est <strong>gratuite</strong>. 
          Vous disposez de <strong>{DAILY_FREE_LIMIT} essais gratuits par jour</strong> pour tester les fonctionnalit?s.
        </p>
        <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 12, flexWrap: "wrap" }}>
          <div style={{ padding: "12px 16px", borderRadius: 12, background: "#0b1128", border: "1px solid #1a2350" }}>
            <div style={{ fontSize: 12, opacity: 0.8 }}>Essais restants aujourd'hui</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>{remaining}</div>
          </div>
          <button
            onClick={handleTry}
            disabled={remaining === 0}
            style={{
              cursor: remaining > 0 ? "pointer" : "not-allowed",
              padding: "12px 18px",
              borderRadius: 12,
              border: "1px solid #2a3a7a",
              background: remaining > 0 ? "linear-gradient(135deg,#2741d9,#5a7bff)" : "#1b234a",
              color: "white",
              fontWeight: 600
            }}
          >
            Consommer un essai
          </button>
          <div style={{ fontSize: 12, opacity: 0.7 }}>
            Les essais se r?initialisent automatiquement chaque jour (UTC).
          </div>
        </div>
      </section>

      <section style={{ marginTop: 28, display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))" }}>
        <div style={{ padding: 16, border: "1px solid #1c2752", borderRadius: 12 }}>
          <div style={{ fontSize: 12, opacity: 0.7 }}>Tarif</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>Gratuit</div>
          <div style={{ fontSize: 14, opacity: 0.85, marginTop: 6 }}>
            Acc?s sans carte bancaire. Limite douce d?essais quotidiens.
          </div>
        </div>
        <div style={{ padding: 16, border: "1px solid #1c2752", borderRadius: 12 }}>
          <div style={{ fontSize: 12, opacity: 0.7 }}>Essais</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>
            {DAILY_FREE_LIMIT} / jour
          </div>
          <div style={{ fontSize: 14, opacity: 0.85, marginTop: 6 }}>
            R?initialisation automatique ? minuit UTC.
          </div>
        </div>
        <div style={{ padding: 16, border: "1px solid #1c2752", borderRadius: 12 }}>
          <div style={{ fontSize: 12, opacity: 0.7 }}>Plus tard</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>Illimit? avec compte</div>
          <div style={{ fontSize: 14, opacity: 0.85, marginTop: 6 }}>
            Options avanc?es ? venir pour les utilisateurs connect?s.
          </div>
        </div>
      </section>

      <footer style={{ marginTop: 36, opacity: 0.6, fontSize: 12 }}>
        ? {new Date().getFullYear()} Agentic ? Offre d?essai gratuite.
      </footer>
    </main>
  );
}

