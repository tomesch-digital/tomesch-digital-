const TD_CONFIG = {
  phone: "📞📞📞",
  email: "info@tomesch-digital.de",
  awinLinks: {
    lexware: "🟢🔴🟢🔴",
    sevdesk: "🟢🔴🟢🔴",
    wiso: "🟢🔴🟢🔴",
    papierkram: "🟢🔴🟢🔴",
    erecht24: "🟢🔴🟢🔴",
    haufe: "🟢🔴🟢🔴",
    usercentrics: "🟢🔴🟢🔴",
    dataguard: "🟢🔴🟢🔴",
    default: "🟢🔴🟢🔴"
  },
  clusters: {
    steuern: ["zugferdpilot.de", "erechnungpilot.de", "gobdpilot.de", "xrechnungpilot.de", "dmspilot.de", "erechnungki.de", "rechnungspruefungki.de", "fakturaki.de", "lohnabrechnungki.de"],
    compliance: ["aiactpilot.de", "nis2agent.de", "dsgvopilot.de", "doraki.de"],
    energie: ["gegpilot.de", "csrdpilot.de", "cbampilot.de", "baukostenki.de"]
  }
};
document.addEventListener("DOMContentLoaded", () => {
  const host = window.location.hostname.replace(/^www\./, "");
  const clusterKey = document.body.dataset.cluster || "steuern";

  document.querySelectorAll("[data-partner]").forEach(el => {
    const key = el.dataset.partner;
    el.href = TD_CONFIG.awinLinks[key] || TD_CONFIG.awinLinks.default;
    el.rel = "nofollow sponsored noopener";
    el.target = "_blank";
    if (!el.textContent.includes("*")) el.textContent += " *";
  });

  const topBanner = document.getElementById("td-banner");
  if (topBanner) {
    topBanner.innerHTML = `<div style="background:#eff6ff;border-bottom:1px solid #bfdbfe;padding:8px 16px;font-size:0.82rem;text-align:center;color:#1e3a8a;"><strong>Transparenz-Hinweis:</strong> Mit * gekennzeichnete Links sind Affiliate-Links (u. a. über AWIN). Bei Abschluss erhalten wir ggf. eine Provision – ohne Mehrkosten für Sie.</div>`;
  }

  const sisters = (TD_CONFIG.clusters[clusterKey] || []).filter(d => d !== host);
  const netLinks = sisters.map(d => `<a href="https://${d}" target="_blank" rel="noopener">${d}</a>`).join(" | ");
  const legalBox = document.getElementById("td-legal");
  if (legalBox) {
    legalBox.innerHTML = `
      <section class="card legal" id="impressum" style="margin-top:24px;">
        <h2>Rechtliche Hinweise &amp; Kontakt</h2>
        <p><strong>Impressum (§ 5 DDG):</strong><br>Tomesch Digital – Inhaber: Günter Tomesch<br>Alte Bahnhofstraße 57, 64380 Roßdorf, Deutschland<br>E-Mail: <a href="mailto:${TD_CONFIG.email}">${TD_CONFIG.email}</a> | Telefon: ${TD_CONFIG.phone}<br>USt-IdNr. gemäß § 27 a UStG: DE479494736<br>Inhaltlich Verantwortlicher (§ 18 Abs. 2 MStV): Günter Tomesch, Alte Bahnhofstraße 57, 64380 Roßdorf</p>
        <p style="margin-top:10px;"><strong>Datenschutzerklärung (DSGVO):</strong><br>1. <em>Verantwortlicher:</em> Günter Tomesch (Anschrift s. o.).<br>2. <em>Hosting:</em> GitHub Pages (GitHub Inc., USA, EU-US Data Privacy Framework); Verarbeitung technischer Server-Logfiles zur Systemsicherheit (Art. 6 Abs. 1 lit. f DSGVO).<br>3. <em>Lokale Checks:</em> Interaktive Rechner auf ${host} laufen vollständig lokal im Browser ohne Datenübertragung.<br>4. <em>Affiliate-Links (AWIN AG):</em> Erst beim Klick auf mit * markierte Links erfolgt eine Weiterleitung über die AWIN AG (Berlin) inkl. Attributions-Cookie zur Provisionszuordnung (Art. 6 Abs. 1 lit. f DSGVO).<br>5. <em>Rechte:</em> Auskunft, Berichtigung, Löschung (Art. 15–18 DSGVO) sowie Beschwerderecht beim Hessischen Beauftragten für Datenschutz und Informationsfreiheit.</p>
        <p style="margin-top:10px;font-size:0.8rem;">Hinweis: Unverbindliche technische Orientierung – ersetzt keine steuerliche oder rechtliche Beratung.</p>
      </section>
      <footer style="text-align:center;padding:24px 16px;font-size:0.85rem;border-top:1px solid #e2e8f0;margin-top:20px;">
        <p>&copy; ${new Date().getFullYear()} Tomesch Digital (Roßdorf) – <a href="https://tomesch-digital.de" target="_blank" rel="noopener">Alle B2B-Domains &amp; Portfolio</a></p>
        <p style="margin-top:6px;">Themen-Netzwerk: ${netLinks}</p>
      </footer>`;
  }
});
