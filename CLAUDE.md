# sparksplanner

Planungs-Dashboards und geteiltes Stunden-Tracking für Digital Sparks (Education Innovation Lab), Okt 2026 – Jan 2027. Leitidee: jedes Konto sieht genau das Dashboard, das es braucht (Personen, Kurse, später Teams).

## Stack
- Statische Seite ohne Build: `index.html`, `styles.css`, `plan.js` (Daten), `app.js` (Darstellung + Tracking)
- `plan.js`: `users[]` (id, n, dashboards[]) + `dashboards{}` mit `type`:
  - `person` → `renderPerson` (Monatsmatrix, Monats-Tabs mobil ≤720px, localStorage `sp-month`)
  - `kurse` → `renderKurse` (Kurse untereinander, nur Pakete mit Tagen; `t` gesamt, `fl`/`ag` davon extern; `who` je Kurs überschreibt Paket-`who`, „offen“ ohne Person; Spalte Zeitraum aus `from` = Zeilen-ids im Personen-Dashboard `fromDash` (Monate mit Tagen) oder Text `when`; `open` = ungeplanter Anteil als gestrichelter Chip; `todos` = offene Punkte aus dem letzten Meeting im Kurskopf; KEIN Stunden-Tracking, Export/Import ausgeblendet)
  - `PLAN.trackIds(d)` = Stunden-Schlüssel (nur `person`), von Seite UND Server genutzt
- Mehrere Dashboards je Konto → Tabs `#dtabs` (localStorage `sp-dash-<user>`). member1: `person` = Q4/26 (Okt–Dez), `q1` = Q1/27 (Jan–Mär, eigene Zeilen-ids `q1-…`, Ist je Quartal getrennt). Q1 enthält bisher nur die laufenden Pakete; Streams ohne Pakete erscheinen als Überschrift mit `emptyNote` („wird im Januar geplant“). Alte Januar-Werte stehen als Kommentar über `q1` in plan.js. Leere Freelance/Agentur/Team-Listen werden ausgeblendet
- `fromDash` im Kurs-Dashboard darf eine Liste sein (`["person","q1"]`), Monate werden hintereinander gehängt
- Toast unten bei „Speicher nicht erreichbar“ bzw. „Speichern fehlgeschlagen“; Ist zeigt dann „– h“ statt „0 h“, Import gesperrt, neuer Versuch alle 30 s
- `api/keepalive.js` + `vercel.json`-Cron (täglich 6:17 UTC): kleine Leseabfrage, damit Supabase (Gratis-Tarif) nicht nach 7 Tagen ohne Zugriff pausiert
- `api/hours.js`: Supabase REST, Tabelle `ds_hours`, RPC `ds_add_hours`; erlaubte ids je Konto via `api/_plan.js` (lädt plan.js mit Fake-`window`). Stunden in halben Schritten (`numeric(7,1)`, Klick = ±0,5 h)
- `api/_supabase.js`: gemeinsamer REST-Zugriff; RLS an ohne Policies → nur Server-Key
- `api/login.js` + `api/_auth.js`: Login-Modal, signiertes HttpOnly-Cookie (30 Tage); `api/hours.js` ohne Login → 401
- Export/Import je aktuellem Dashboard: JSON `{app, dashboard, exported, hours:{id:h}, rows}`; Import → `POST /api/hours {set}`
- `og.png`: Social Image (1200×630), Quelle `og/og.html` (liest `dashboards.person`), Render-Befehl im Kommentar
- `.vercelignore`: og/, supabase/, Doku werden nicht deployed
- Lokal testen: `node .claude/devserver.js` → http://localhost:4317 (simuliertes Supabase, Login member1/member2 · testtest); `.claude/launch.json` startet ihn im Browser-Pane
- Env-Variablen: `SUPABASE_URL` + `SUPABASE_SECRET_KEY` (oder `SUPABASE_SERVICE_ROLE_KEY`), `PLANNER_USERS` (`member1:pw,member2:pw`), optional `PLANNER_SECRET`

## Regeln
- Planänderungen nur in `plan.js`. Paket-, Zeilen- und Kurs-`id`s nie ändern (sonst Zähler bei 0). Keine zweite id-Liste mehr in der API.
- Neuer Dashboard-Typ: Render-Funktion in `app.js` (gibt `{track, sums}` zurück) + Zweig in `PLAN.trackIds`.
- PRIO-Label: `prio: true` an Zeilen, Anzeige per `showPrio` (aktuell aus). DEPRIO-Label: `deprio: "<monat>"` → rot umrandet direkt hinter den Tagen dieses Monats (`true` = hinter dem Namen) (aktuell Landing Page V3, Influencer Kampagne, Greenjobs · Interactive).
- Passwörter nie ins Repo (öffentlich!), nur in `PLANNER_USERS` auf Vercel.
- Datenschutz: `plan.js` ist trotz Login öffentlich lesbar (statisch + öffentliches Repo), inkl. Vornamen bei „Wer“; geschützt sind nur die Ist-Stunden.
- Nutzer-/Datei-Eingaben nie per innerHTML einsetzen.

## Status
- 2026-10-21: Aus `~/Downloads/planner` übernommen. GitHub https://github.com/erikberndt/sparksplanner (öffentlich), Vercel https://sparksplanner.vercel.app (persönlicher Account), Supabase verbunden.
- 2026-10-26: Halbe Stunden (Migration `supabase/migration-2026-10-halbe-stunden.sql` in Supabase gelaufen).
- 2026-10-26: Kurs-Dashboard ohne Tracking, nur Pakete mit Tagen, Zeiträume aus Ginas Plan (member1 = Gina).
- 2026-10-26: Namensänderung per Klick wieder entfernt (Tabelle `ds_names` evtl. noch in Supabase, ungenutzt). Dashboards eingeführt: member1 → `person`, member2 → `sparks` (Einsamkeit/DKHW, Mythos Neutralität/Robert Bosch, Klassenrat/DeGeDe). Auf Vercel nötig: `PLANNER_USERS` um `member2:…` ergänzen + Redeploy.
- 2026-11-12: Mythos nach Meeting angepasst: Release 15.2., Testing entfällt, Dev 4 T, Marketing 3 T fest + Kampagne offen (max. 3.000 €), offene Punkte im Kurskopf.
- 2026-11-21: Supabase war pausiert → Deployments seit 12.11. scheiterten mit „Resource provisioning timed out“, live blieb der Stand vom 27.10. Nach Supabase-Restart per `vercel redeploy` behoben. Projekt ist jetzt per `vercel link` verknüpft (Scope `wanr`); Diagnose: `vercel ls`, `vercel inspect <url>`, `vercel api /v13/deployments/<id>` (errorMessage), `vercel logs --level error`.
- 2026-12-08: Supabase erneut pausiert („Suspended“ bei Vercel seit 8.12. früh) → Stunden nicht sichtbar, Daten bleiben erhalten. Gegenmittel: täglicher Keepalive-Cron. Neu: Ansichten Q4/26 + Q1/27 für member1 (Januar nach Q1 verschoben), „Klassenrat · Support“ heißt jetzt „Klassenrat · Interactive“ (id unverändert). Wenn Supabase pausiert ist, scheitern Deployments mit „Resource provisioning timed out“ – erst Supabase wiederherstellen, dann `vercel redeploy`.
