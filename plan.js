/* =====================================================================
   Digital Sparks Hours – Planungsdaten
   Nur diese Datei muss geändert werden, wenn sich der Plan ändert.

   Aufbau:
     users       wer sich anmelden kann und welche Dashboards er sieht
     dashboards  die Planungs-Ansichten, je nach Zweck ein eigener Typ:
                   type "person"  Monatsplanung einer Person (Tage je Monat)
                   type "kurse"   mehrere Kurse (Sparks) untereinander, je
                                  Kurs immer alle Arbeitspakete
   ===================================================================== */

window.PLAN = {
  stand: "08.12.2026",
  hoursPerDay: 8,          // Planwert in Stunden = Tage × hoursPerDay
  showPrio: false,         // PRIO-Label anzeigen (true) oder ausblenden (false)

  // Konten im Login-Dropdown. id muss zu PLANNER_USERS in Vercel passen
  // (Passwörter stehen nur dort, nie hier). dashboards = welche Ansichten
  // das Konto sieht; bei mehreren erscheinen oben Tabs zum Umschalten.
  users: [
    { id: "member1", n: "member1", dashboards: ["person", "q1"] },
    { id: "member2", n: "member2", dashboards: ["sparks"] }
  ],

  dashboards: {

    /* ---------------------------------------------------------------
       Personen-Dashboard: Monatsplanung eines Teammitglieds
       --------------------------------------------------------------- */
    person: {
      type: "person",
      title: "member1",        // große Überschrift oben
      tab: "Q4/26",            // Name im Umschalter (nur bei mehreren Dashboards)
      freelanceBudget: 6,      // Freelancertage gesamt

      // cap = verfügbare Arbeitstage der Person im Monat (Urlaub schon abgezogen)
      months: [
        { k: "okt", n: "Oktober",  d: "16.–30.10.", cap: 11 },
        { k: "nov", n: "November", d: "2.–30.11.",  cap: 21 },
        { k: "dez", n: "Dezember", d: "1.–18.12.",  cap: 14 }
      ],                       // Januar steht seit 8.12. in Q1/27 (dashboards.q1)

      streams: {
        base:   { n: "Laufend",     c: "--eil" },
        strat:  { n: "DS · Strat",  c: "--strat" },
        sparks: { n: "DS · Sparks", c: "--sparks" }
      },

      // Arbeitspakete
      //   p  = Tage der Person je Monat
      //   fl = Freelance-Tage je Monat (kostet die Person nichts)
      //   ag = Agentur-Tage je Monat (kostet die Person nichts)
      //   deprio: "nov" = Label „DEPRIO“ (rot umrandet) direkt hinter den Tagen dieses Monats
      //           (true = hinter dem Paketnamen)
      //   id = fester Schlüssel für das Stunden-Tracking. NICHT ändern, sonst
      //        startet der Zähler dieses Pakets wieder bei 0. Der Name (n) darf
      //        frei geändert werden.
      rows: [
        { id: "r_other-stuff",         s: "base",   n: "Other stuff",         sub: "Sonstiges, ungeplant",               p: {} },
        { id: "r_leitung-okr-1",       s: "base",   n: "Leitung OKR-1",       sub: "max. 2 T bis 5.11., strikt",         p: { okt: 1.5, nov: 0.5 } },
        { id: "r_meetings",            s: "base",   n: "Meetings",            sub: "0,5 T pro Woche",                    p: { okt: 1, nov: 2, dez: 1.5 } },
        { id: "r_support-marketing",   s: "base",   n: "Support-Marketing",   sub: "0,5 T pro Woche, getimeboxed",       p: { okt: 1, nov: 2, dez: 1.5 } },

        { id: "r_brandbook-v1",        s: "strat",  n: "Brandbook V1",        sub: "1 T MA, 2 T Freelance",              p: { okt: 1 }, fl: { nov: 2 } },
        { id: "r_landing-page-v3",     s: "strat",  n: "Landing Page V3",     sub: "mind. 3 T im Nov",                   p: { okt: 1, nov: 3 }, deprio: "nov" },
        { id: "r_influencer-kampagne", s: "strat",  n: "Influencer Kampagne", sub: "Direction, 4 Wochen à 0,5 T · inhaltlich extern", p: { nov: 2 }, prio: true, deprio: "nov" },
        { id: "r_berliner-cluster",    s: "strat",  n: "Berliner Cluster · Support", sub: "Video & Page, beides im Nov",   p: { nov: 2 } },
        { id: "r_pitch-v1",            s: "strat",  n: "Pitch V1",            sub: "eher Brandbook-Input",               p: { nov: 2, dez: 1 } },

        { id: "r_greenjobs-interactive",  s: "sparks", n: "Greenjobs · Interactive",  sub: "intern · Release Mitte Dez",             p: { okt: 1, nov: 2, dez: 1 }, deprio: "nov" },
        { id: "r_greenjobs-marketing",    s: "sparks", n: "Greenjobs · Marketing",    sub: "",                                       p: { dez: 1 } },
        { id: "r_einsamkeit-interactive", s: "sparks", n: "Einsamkeit · Interactive", sub: "intern · Test ab 16.11. · Release 15.1.",   p: { nov: 5 }, prio: true },
        { id: "r_einsamkeit-game",        s: "sparks", n: "Einsamkeit · Game",        sub: "",                                       p: { nov: 2, dez: 2 }, fl: { dez: 2 }, prio: true },
        { id: "r_einsamkeit-kampagne",    s: "sparks", n: "Einsamkeit · Kampagne",    sub: "Steuerung, Umsetzung Agentur",           p: { dez: 1 }, ag: { dez: 2 }, prio: true },
        { id: "r_mythos-support",         s: "sparks", n: "Mythos · Support",         sub: "Marktplatz · Release 15.2.",             p: { dez: 2 }, prio: true },
        { id: "r_mythos-kampagne",        s: "sparks", n: "Mythos · Kampagne",        sub: "Steuerung, Umsetzung Agentur",           p: { dez: 1 }, ag: { dez: 2 }, prio: true },
        { id: "r_klassenrat-support",     s: "sparks", n: "Klassenrat · Interactive", sub: "Marktplatz · Einarbeitung Dez · Release 5.2.", p: { dez: 1 } },
        { id: "r_klassenrat-marketing",   s: "sparks", n: "Klassenrat · Marketing",   sub: "erst im Jan · wird in Q1/27 geplant",    p: {} }
      ],

      // Wer übernimmt was (Listen unter der Tabelle)
      outsourcing: {
        freelance: [
          { t: "Brandbook V1",      v: "2 T", s: "Nov · MA steuert mit 1 T (Okt)" },
          { t: "Einsamkeit · Game", v: "2 T", s: "Dez" }
        ],
        agentur: [
          { t: "Einsamkeit · Kampagne", v: "2 T", s: "Dez · Jan wird in Q1/27 geplant" },
          { t: "Mythos · Kampagne",     v: "2 T", s: "Dez · Jan wird in Q1/27 geplant" }
        ],
        team: [
          { t: "Pitch V1",            v: "bis Feb",    s: "MA liefert 2 T im Nov, 1 T im Dez, Jan wird in Q1/27 geplant" },
          { t: "Influencer Kampagne", v: "inhaltlich", s: "MA macht 2 T Direction im Nov" }
        ]
      },

      notes: [
        "<b>OKR-1</b> endet laut Plan am 5.11. Falls es danach weiterläuft, kommen etwa 0,5 T pro Woche dazu.",
        "<b>Urlaub:</b> 8.11. ist ein Sonntag und kostet keinen Arbeitstag. Weihnachten 21.12.–8.1. ist nicht als Arbeitszeit gezählt.",
        "<b>Ausgleichstage:</b> Dieses Jahr keine. Alle 5 T sind offen und müssen 2027 genommen werden.",
        "<b>Marktplatz-Sparks:</b> Mythos 3 T Support, Klassenrat 3 T Interactive, ohne Aufteilung in Brief und Interactive."
      ]
    },


    /* ---------------------------------------------------------------
       Personen-Dashboard Q1/27: nächste Planung von member1
       Eigene Zeilen-ids (q1-…), damit die Ist-Stunden je Quartal getrennt
       zählen. Planung von member1 vom 17.12.2026.
       Januar-Werte aus der alten Planung (Okt–Jan), als Merkzettel:
         Pitch V1 1 T · Einsamkeit-Kampagne 1 T + Agentur 2 T ·
         Mythos-Support 1 T · Mythos-Kampagne 1 T + Agentur 2 T ·
         Klassenrat-Interactive 2 T · Klassenrat-Marketing 1 T
       --------------------------------------------------------------- */
    q1: {
      type: "person",
      title: "member1",
      tab: "Q1/27",
      freelanceBudget: 15.5,   // noch nicht bestätigt: Summe der geplanten Freelance-Tage
      emptyNote: "wird noch geplant",

      // cap ohne Urlaub; Feb/Mär = Arbeitstage abzüglich 8.3. (Frauentag Berlin) und Ostern 26./29.3.
      months: [
        { k: "jan", n: "Januar",  d: "11.–29.1.", cap: 15 },
        { k: "feb", n: "Februar", d: "1.–26.2.",  cap: 20 },
        { k: "mär", n: "März",    d: "1.–31.3.",  cap: 20 }
      ],

      streams: {
        base:   { n: "Laufend",     c: "--eil" },
        strat:  { n: "DS · Strat",  c: "--strat" },
        sparks: { n: "DS · Sparks", c: "--sparks" }
      },

      rows: [
        { id: "q1-other-stuff",          s: "base",   n: "Other stuff",                sub: "Sonstiges, ungeplant",                              p: {} },
        { id: "q1-meetings",             s: "base",   n: "Meetings",                   sub: "0,5 T pro Woche",                                   p: { jan: 1.5, feb: 2, "mär": 2 } },
        { id: "q1-support-marketing",    s: "base",   n: "Support-Marketing",          sub: "0,5 T pro Woche, wie Q4",                           p: { jan: 1.5, feb: 2, "mär": 2 } },
        { id: "q1-okr-1",                s: "base",   n: "OKR 1 · Sparring",           sub: "je 1 T im Jan und Feb",                             p: { jan: 1, feb: 1 } },

        { id: "q1-didacta-print",        s: "strat",  n: "Didacta · Print",            sub: "bis 22.1. · 8 T Freelance",                         p: { jan: 8 }, fl: { jan: 8 } },
        { id: "q1-academy-sparring",     s: "strat",  n: "Academy · Sparring",         sub: "im Feb",                                            p: { feb: 1 } },
        { id: "q1-academy-brand",        s: "strat",  n: "Academy · Sparring Brand",   sub: "ab Feb",                                            p: { feb: 0.5, "mär": 0.5 } },
        { id: "q1-ui-branding",          s: "strat",  n: "UI Branding",                sub: "ab Feb",                                            p: { feb: 1, "mär": 1 } },
        { id: "q1-landing-page-iteration", s: "strat", n: "Landing Page · Iteration",  sub: "ab Feb",                                            p: { feb: 1, "mär": 1 } },

        { id: "q1-einsamkeit-content",   s: "sparks", n: "Einsamkeit · Spark Content", sub: "bis 18.1. · Studi 3 T",                             p: { jan: 1 }, fl: { jan: 3 } },
        { id: "q1-einsamkeit-review",    s: "sparks", n: "Einsamkeit · Review, Interactives, Video", sub: "je 0,5 T · bis 18.1.",                p: { jan: 1.5 } },
        { id: "q1-einsamkeit-marketing", s: "sparks", n: "Einsamkeit · Marketing",     sub: "Landingpage 11.1. · Newsletter + Insta-Ads 18.1. · Social-Serie + Flyer 31.1. · Newsletter 28.2.", p: { jan: 5.5, feb: 0.5 } },
        { id: "q1-mythos-brief",         s: "sparks", n: "Mythos · Brief",             sub: "Release 15.2.",                                     p: { jan: 1 } },
        { id: "q1-mythos-interactive",   s: "sparks", n: "Mythos · Interactive",       sub: "Release 15.2.",                                     p: { jan: 1, feb: 2 } },
        { id: "q1-mythos-review",        s: "sparks", n: "Mythos · Review",            sub: "vor Release 15.2.",                                 p: { feb: 1 } },
        { id: "q1-mythos-marketing",     s: "sparks", n: "Mythos · Marketing-Support", sub: "für die Kampagne",                                  p: { feb: 2 } },
        { id: "q1-klassenrat-video",     s: "sparks", n: "Klassenrat · Video",         sub: "Anbahnung Schnitt im Jan · Aufnahme + Schnitt im Feb, Studi 1,5 T", p: { jan: 0.5, feb: 1.5 }, fl: { feb: 1.5 } },
        { id: "q1-klassenrat-briefing",  s: "sparks", n: "Klassenrat · Briefing Illus", sub: "",                                                 p: { jan: 0.5 } },
        { id: "q1-klassenrat-interactive", s: "sparks", n: "Klassenrat · Interactive", sub: "Ebba 3 T",                                          p: { jan: 2 }, fl: { jan: 3 } },
        { id: "q1-wald",                 s: "sparks", n: "Wald",                       sub: "Start im Feb, erstmal 2 T",                         p: { feb: 2 } }
      ],

      outsourcing: {
        freelance: [
          { t: "Didacta · Print",            v: "8 T",   s: "Jan, bis 22.1." },
          { t: "Einsamkeit · Spark Content", v: "3 T",   s: "Jan · Studi" },
          { t: "Klassenrat · Interactive",   v: "3 T",   s: "Jan · Ebba" },
          { t: "Klassenrat · Video",         v: "1,5 T", s: "Feb · Studi" }
        ],
        agentur: [],
        team: []
      },

      notes: [
        "<b>Monate geschätzt:</b> Wo nur ein Thema ohne Datum stand, ist die Verteilung ein Vorschlag (z. B. Mythos Interactive Jan/Feb, „ab Feb“ auf Feb und März verteilt).",
        "<b>Januar ist überbucht:</b> 25 T geplant bei 15 Arbeitstagen (11.–29.1.). Allein Didacta braucht 8 T bis 22.1.",
        "<b>Kapazität:</b> Urlaub noch nicht abgezogen. 8.3. (Frauentag, Berlin) und Ostern 26./29.3. sind schon raus.",
        "<b>Ausgleichstage:</b> 5 T aus 2026 sind offen und müssen 2027 genommen werden.",
        "<b>Releases:</b> Einsamkeit 15.1. · Klassenrat W1 Feb (5.2.) · Mythos 15.2."
      ]
    },

    /* ---------------------------------------------------------------
       Kurs-Dashboard: die drei Sparks untereinander, je Kurs alle Pakete
       --------------------------------------------------------------- */
    sparks: {
      type: "kurse",
      title: "Sparks",
      tab: "Sparks",
      // Zeiträume kommen aus diesen Personen-Dashboards (member1 = Gina, Q4/26 + Q1/27):
      // je Kurs unter "from" stehen die passenden Zeilen-ids von dort.
      fromDash: ["person", "q1"],

      // Arbeitspakete in dieser Reihenfolge. Je Kurs erscheinen nur die mit Tagen.
      //   who = wer das Paket macht (Agentur/Freelance wird automatisch ergänzt)
      packages: [
        { id: "contenterarbeitung", n: "Content-Erarbeitung", who: "" },
        { id: "contentsupport",     n: "Content-Support",     who: "Jorina" },
        { id: "interactive",        n: "Interactive",         who: "Gina" },
        { id: "briefing",           n: "Briefing",            sub: "Video, Illu", who: "Gina" },
        { id: "marketing",          n: "Marketing",           who: "Gina / Stephan" },
        { id: "einpflegen",         n: "Einpflegen",          who: "Content-Team" },
        { id: "iteration",          n: "Iteration & Review",  who: "Content & Gina" },
        { id: "dev",                n: "Dev",                 who: "Paul" }
      ],

      // Kurse
      //   t       = Tage je Paket gesamt (inkl. extern); Pakete ohne Tage werden nicht gezeigt
      //   fl / ag = davon Freelance / Agentur (kostet das Team nichts)
      //   who     = abweichende Personen für ein Paket in diesem Kurs
      //   from    = Zeilen-ids aus dem Personen-Dashboard → Zeitraum (Monate mit Tagen)
      //   when    = Zeitraum als Text, falls nicht aus "from" ableitbar
      //   open    = noch ungeplanter Anteil eines Pakets als Text (gestrichelt, z. B. "Kampagne ? T")
      //   todos   = offene Punkte aus dem letzten Meeting (Liste im Kurskopf)
      //   test / release: Datum oder "tbd"
      courses: [
        {
          id: "einsamkeit", n: "Einsamkeit", partner: "DKHW",
          kind: "intern", kindLabel: "Interner Kurs · mehr Ressourcen",
          sub: "Eigener Spark mit neuen Interactive-Inhalten und eigener Kampagne.",
          test: "ab 16.11.", release: "15.1.",
          t:  { contenterarbeitung: 15, interactive: 11, briefing: 1, marketing: 6, einpflegen: 2, iteration: 2 },
          fl: { interactive: 2 },
          ag: { marketing: 4 },
          notes: { marketing: "Kampagne" },
          who: { contenterarbeitung: "Hannah, Susanne, Jorina, Jessi" },
          from: { interactive: ["r_einsamkeit-interactive", "r_einsamkeit-game"], marketing: ["r_einsamkeit-kampagne", "q1-einsamkeit-marketing"] }
        },
        {
          id: "mythos", n: "Mythos Neutralität", partner: "Robert Bosch",
          kind: "markt", kindLabel: "Marktplatzkurs",
          sub: "Marktplatz-Spark: nur Support, aber eigene Kampagne. Release verschoben auf 15.2. (statt 15.1.), bis dahin muss V1 Akademie stehen.",
          test: "entfällt", release: "15.2.",
          t:  { contentsupport: 3, interactive: 3, briefing: 1, marketing: 3, einpflegen: 1, iteration: 2, dev: 4 },
          open: { marketing: "Kampagne ? T · max. 3.000 €" },
          notes: {
            interactive: "Kickoff im Dez · Tom blockt Zeit für komplexere Übungen",
            briefing: "Briefing-Support · Feedback-Termin im Dez · Illus & Videos extern",
            marketing: "3 T fest fürs Release: Newsletter & Landingpage",
            dev: "+3 T · V1 Akademie bis 15.2."
          },
          who: { interactive: "Gina, Tom", briefing: "Gina + extern (Illu, Video)" },
          when: { dev: "bis 15.2." },
          todos: [
            "Paul über den neuen Termin 15.2. informieren",
            "Kathinka lädt im Dez zum Interactive-Kickoff ein (Gina, Tom)",
            "Kathinka lädt im Dez zum Briefing-Feedback ein (Gina, Paul)",
            "Sarah & Stephan stimmen die erweiterte Kampagne ab (Plakate vor Schulen, Robert-Bosch-Initiativen: tbd)"
          ],
          from: { interactive: ["r_mythos-support", "q1-mythos-interactive"], briefing: ["r_mythos-support", "q1-mythos-brief"], iteration: ["q1-mythos-review"], marketing: ["q1-mythos-marketing"] }
        },
        {
          id: "klassenrat", n: "Klassenrat", partner: "DeGeDe",
          kind: "markt", kindLabel: "Marktplatzkurs",
          sub: "Marktplatz-Spark mit klassischem Marketingpaket.",
          test: "tbd", release: "W1 Februar",
          t:  { contentsupport: 3, interactive: 3, briefing: 1, marketing: 3, einpflegen: 1, iteration: 2, dev: 1 },
          from: { interactive: ["r_klassenrat-support", "q1-klassenrat-interactive"], briefing: ["r_klassenrat-support", "q1-klassenrat-briefing"], marketing: ["r_klassenrat-marketing"] }
        }
      ]
    }
  }
};

// Stunden-Schlüssel je Dashboard (Pakete mit +/−-Zähler). Wird von der Seite
// UND vom Server benutzt (api/_plan.js), damit beide dieselben Pakete kennen.
// Kurs-Dashboards haben kein Stunden-Tracking.
window.PLAN.trackIds = (d) => (d.type === "person" ? d.rows.map((r) => r.id) : []);
