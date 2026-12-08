// Täglicher Ping an Supabase (Vercel-Cron, siehe vercel.json).
// Supabase pausiert Projekte im Gratis-Tarif nach einer Woche ohne Datenbankzugriff;
// dann sind die Stunden nicht erreichbar (nicht gelöscht). Eine kleine Leseabfrage
// pro Tag hält das Projekt wach. Gibt keine Daten zurück.
const { configured, supabase } = require("./_supabase");

module.exports = async (req, res) => {
  if (!configured()) return res.status(503).json({ ok: false });
  try {
    await supabase("ds_hours?select=id&limit=1");
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error("keepalive", e.message);
    res.status(500).json({ ok: false });
  }
};
