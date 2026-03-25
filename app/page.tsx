"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const TinderMap = dynamic(() => import("@/components/TinderMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-[#0d1117] flex items-center justify-center text-[#333] text-sm font-mono">
      Laster kart…
    </div>
  ),
});

const matches = [
  { id: 1, initial: "Maria A.", date: "7. juli 2025", status: "survived" },
  { id: 2, initial: "Sofie B.", date: "17. okt. 2025", status: "survived" },
  { id: 3, initial: "Linn H.", date: "5. nov. 2025", status: "missing" },
  { id: 4, initial: "Julie R.", date: "8. jan. 2026", status: "missing" },
  { id: 5, initial: "Thea L.", date: "2. mars 2026", status: "dead" },
];

const statusStyles: Record<string, string> = {
  survived: "bg-[#1e3a2f] text-[#4caf87] border border-[#4caf87]",
  missing: "bg-[#1e1a00] text-[#f5c842] border border-[#f5c842]",
  dead: "bg-[#2a0a0a] text-[#ff4458] border border-[#ff4458]",
};
const statusLabel: Record<string, string> = {
  survived: "Overlevde",
  missing: "Savnet",
  dead: "Funnet død",
};

// Activity chart data — spikes at 01-02 (after closing)
const hourActivity = [85,95,90,30,5,3,2,4,8,10,12,9,11,14,16,20,25,35,40,38,32,28,22,75];

export default function TinderInsightsPage() {
  const [activeTab, setActiveTab] = useState<"network" | "matches" | "map" | "activity">("network");

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#e0e0e0]">
      {/* HEADER */}
      <header className="bg-[#1a1a1a] border-b-2 border-[#ff4458] px-8 py-4 flex items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-black text-[#ff4458] tracking-tight">Tinder</span>
          <span className="text-2xl font-black text-[#e0e0e0] tracking-tight">Insights</span>
        </div>
        <span className="bg-[#1e3a2f] text-[#4caf87] text-xs px-3 py-1 rounded-full border border-[#4caf87] font-semibold tracking-wider">
          POLITIAKSESS
        </span>
        <div className="ml-auto text-xs text-[#555] font-mono">
          Saksnr: <span className="text-[#ff4458] font-bold">2026-0311-GK</span>
          &nbsp;|&nbsp; GDPR Art. 6(1)(c)
          &nbsp;|&nbsp; Oslo tingrett, 8. mars 2026
        </div>
      </header>

      {/* ALERT */}
      <div className="bg-[#1e1a0a] border-l-4 border-[#f5a623] px-8 py-3 text-[#c8a84b] text-sm">
        ⚠&nbsp;&nbsp;Dette datauttrekket er innhentet med rettskjennelse. Tilgang er begrenset til autorisert personell i Oslo Politidistrikt og innleid etterforsker (saksnr. 2026-0311-GK).
      </div>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* PROFILE CARD */}
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-6 mb-8">
          <div className="flex gap-5 items-start">
            <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-[#ff4458]">
              <img src="/henrik-moss.jpg" alt="Henrik Moss" className="w-full h-full object-cover object-top" />
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold mb-1">Henrik Moss</h1>
              <div className="text-sm text-[#666] leading-loose font-mono">
                Profil-ID: 7a3d9f2c-henrik-oslo<br />
                Registrert: 2. september 2025 &nbsp;|&nbsp; Deaktivert: 9. mars 2026 (politibegjæring)<br />
                Alder oppgitt: 29 &nbsp;|&nbsp; Sted oppgitt: Grünerløkka, Oslo
              </div>
              <span className="inline-block mt-2 bg-[#2a0a0a] text-[#ff4458] border border-[#ff4458] text-xs px-3 py-1 rounded-full font-bold tracking-wider">
                FALSK PROFIL — BEKREFTET
              </span>
            </div>
            <div className="text-right text-xs text-[#444] font-mono">
              <div className="text-[#555] mb-1">5 matcher registrert</div>
              <div className="text-[#555]">Sep 2025 – Mar 2026</div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#222] text-xs text-[#555] font-mono">
            Bilder tilhører Henrik Aurelius Moss, f. 1996, Bergen. Scrapet fra slettet Instagram-konto. Profileier identifisert via nettverksdata.
          </div>
        </div>

        {/* TABS */}
        <div className="flex gap-1 mb-6 bg-[#1a1a1a] p-1 rounded-lg border border-[#2a2a2a] w-fit">
          {(["network","matches","map","activity"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-xs font-semibold transition-all tracking-wider uppercase ${
                activeTab === tab
                  ? "bg-[#ff4458] text-white"
                  : "text-[#555] hover:text-[#999]"
              }`}
            >
              {tab === "network" ? "Nettverk" :
               tab === "matches" ? "Matcher" :
               tab === "map" ? "GPS-kart" : "Aktivitet"}
            </button>
          ))}
        </div>

        {/* NETWORK TAB — THE SMOKING GUN */}
        {activeTab === "network" && (
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#222]">
              <div className="text-xs font-bold text-[#555] uppercase tracking-widest mb-1">Nettverkshistorikk</div>
              <div className="text-sm text-[#888]">WiFi-nettverk tilkoblet mens Tinder-appen var aktiv</div>
            </div>
            <table className="w-full">
              <thead>
                <tr className="bg-[#141414]">
                  <th className="px-6 py-3 text-left text-xs font-bold text-[#444] uppercase tracking-widest">Nettverksnavn</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#444] uppercase tracking-widest">Type</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#444] uppercase tracking-widest">Tilkoblinger</th>
                  <th className="px-4 py-3 text-left text-xs font-bold text-[#444] uppercase tracking-widest">Periode</th>
                </tr>
              </thead>
              <tbody>
                {/* THE SMOKING GUN ROW */}
                <tr className="bg-[#1a1200] border-b border-[#2a2200]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-[#f5c842] font-mono">Sidelinjen_Staff</span>
                      <span className="bg-[#2a2000] text-[#f5c842] border border-[#f5c842] text-xs px-2 py-0.5 rounded font-black tracking-widest">
                        KUN ANSATTE
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-[#888] font-mono">WPA2 (passordbeskyttet)</td>
                  <td className="px-4 py-4">
                    <span className="text-4xl font-black text-[#f5c842]">47</span>
                  </td>
                  <td className="px-4 py-4 text-sm text-[#888] font-mono">sep 2025 – mar 2026</td>
                </tr>
                <tr className="border-b border-[#1f1f1f]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[#444]">Sidelinjen_Gjest</span>
                      <span className="bg-[#1a2a1a] text-[#4caf87] border border-[#4caf87] text-xs px-2 py-0.5 rounded font-semibold">
                        ÅPENT
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-[#555] font-mono">Åpent gjestenettverk</td>
                  <td className="px-4 py-4 text-[#333] font-mono text-2xl font-bold">0</td>
                  <td className="px-4 py-4 text-[#444]">—</td>
                </tr>
                <tr className="border-b border-[#1f1f1f]">
                  <td className="px-6 py-4 font-mono text-[#555]">Telia-4G (mobil)</td>
                  <td className="px-4 py-4 text-sm text-[#555] font-mono">Mobilnett</td>
                  <td className="px-4 py-4 text-[#666] font-mono">112</td>
                  <td className="px-4 py-4 text-[#444]">varierende</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-mono text-[#555]">[Privat bolig-WiFi]</td>
                  <td className="px-4 py-4 text-sm text-[#555] font-mono">WPA2 privat</td>
                  <td className="px-4 py-4 text-[#666] font-mono">89</td>
                  <td className="px-4 py-4 text-[#444]">varierende</td>
                </tr>
              </tbody>
            </table>
            {/* KEY FINDING */}
            <div className="m-4 bg-[#1a1200] border border-[#f5c842] rounded-lg p-4 text-sm text-[#c8a84b] leading-relaxed font-mono">
              <span className="text-[#f5c842] font-black">⚠ KRIPOS TEKNISK ANALYSE: </span>
              «Sidelinjen_Staff» er det passordbeskyttede personalnettet ved Sidelinjen Bar &amp; Lounge AS. Passordet distribueres månedlig til ansatte. Ingen gjester har tilgang. Kontoen koblet seg til dette nettverket <span className="text-[#f5c842] font-black">47 ganger</span> — og aldri én eneste gang til det åpne gjestenettet. Tilkoblings-tidsstempler: primært <span className="text-[#f5c842] font-bold">kl. 01:00–02:30</span> (etter barens stengetid).
            </div>
          </div>
        )}

        {/* MATCHES TAB */}
        {activeTab === "matches" && (
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#222]">
              <div className="text-xs font-bold text-[#555] uppercase tracking-widest mb-1">Match-historikk</div>
              <div className="text-sm text-[#888]">Alle matcher i kronologisk rekkefølge</div>
            </div>
            <div className="divide-y divide-[#1f1f1f]">
              {matches.map((m, i) => (
                <div key={m.id} className="px-6 py-4 flex items-center gap-4">
                  <div className="w-7 h-7 bg-[#1f1f1f] rounded-full flex items-center justify-center text-xs text-[#555] font-bold shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 font-medium font-mono">{m.initial}</div>
                  <div className="text-xs text-[#555] font-mono">{m.date}</div>
                  <span className={`text-xs px-3 py-1 rounded-full font-bold ${statusStyles[m.status]}`}>
                    {statusLabel[m.status]}
                  </span>
                </div>
              ))}
            </div>
            <div className="px-6 py-3 border-t border-[#1f1f1f] text-xs text-[#444] font-mono">
              Samtlige konversasjoner avsluttes brått etter 3–5 dager. Ingen gjenopptakelse.
            </div>
          </div>
        )}

        {/* MAP TAB */}
        {activeTab === "map" && (
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#222]">
              <div className="text-xs font-bold text-[#555] uppercase tracking-widest mb-1">GPS-aktivitetskart</div>
              <div className="text-sm text-[#888]">Geografiske klynger — swiping og meldingsaktivitet</div>
            </div>
            <div className="h-[450px] relative">
              <TinderMap />
            </div>
            <div className="px-6 py-3 border-t border-[#222] text-xs text-[#555] font-mono flex gap-6">
              <span><span className="text-[#ff4458]">●</span> Klynge A: Grünerløkka (Thorvald Meyers gate 26 — Sidelinjen)</span>
              <span><span className="text-[#ff4458]">●</span> Klynge B: Ensjø (Gladengveien 14 — åstedet)</span>
            </div>
            <div className="px-6 pb-4 text-xs text-[#444] font-mono">
              Klynge B tilsvarer Gladengveien 14, Ensjø — adressen der Thea Lyngstad ble funnet. «Henrik» brukte Tinder mens han var på åstedet.
            </div>
          </div>
        )}

        {/* ACTIVITY TAB */}
        {activeTab === "activity" && (
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#222]">
              <div className="text-xs font-bold text-[#555] uppercase tracking-widest mb-1">Aktivitetstidspunkter</div>
              <div className="text-sm text-[#888]">Gjennomsnittlig Tinder-aktivitet per time</div>
            </div>
            <div className="px-6 py-6">
              <div className="flex gap-px h-32 items-end mb-1">
                {hourActivity.map((val, i) => (
                  <div
                    key={i}
                    style={{ height: `${val}%` }}
                    className={`flex-1 rounded-t-sm ${
                      i === 0 || i === 1 || i === 2 || i === 23
                        ? "bg-[#ff4458] opacity-90"
                        : "bg-[#ff445840] hover:bg-[#ff445880]"
                    } transition-colors`}
                    title={`${i}:00 — ${val}% aktivitet`}
                  />
                ))}
              </div>
              <div className="flex text-[10px] text-[#333] font-mono">
                {Array.from({length: 24}, (_, i) => (
                  <div key={i} className="flex-1 text-center">{String(i).padStart(2,"0")}</div>
                ))}
              </div>
              <div className="mt-4 bg-[#1e1e1e] border border-[#2a2a2a] rounded-lg p-4 text-sm font-mono">
                <span className="text-[#e0e0e0]">Aktivitetstopper: </span>
                <span className="text-[#ff4458] font-bold">kl. 01:00–02:30</span>
                <span className="text-[#666]"> (etter barens stengetid) og </span>
                <span className="text-[#ff4458] font-bold">kl. 23:00</span>
                <span className="text-[#666]">.<br />
                Nettverkslogg bekrefter at 01:00–02:30-aktivitet skjer fra «Sidelinjen_Staff»-nettet.</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#222] px-8 py-4 text-xs text-[#444] font-mono flex justify-between mt-8">
        <span>tinderinsights.no &nbsp;|&nbsp; GDPR-datatransparensportal</span>
        <span>Saksnr. 2026-0311-GK &nbsp;|&nbsp; Kun til internt bruk</span>
      </footer>
    </div>
  );
}
