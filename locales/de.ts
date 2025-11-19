
export default {
  "header": {
    "title": "Digitaltechnik"
  },
  "sidebar": {
    "title": "Digitaltechnik"
  },
  "nav": {
    "moduleTitle": "Digitaltechnik",
    "booleanAlgebra": "Boolesche Algebra",
    "kvMaps": "KV-Diagramme",
    "combinatorialCircuits": "Kombinatorische Schaltungen",
    "sequentialCircuits": "Sequentielle Schaltungen",
    "automata": "Automaten",
    "explanation": "Erklärung",
    "examples": "Beispiele aus dem Alltag",
    "exercises": "Übungen",
    "simulation": "Simulation"
  },
  "comingSoon": {
    "title": "Kommt bald!",
    "description": "Dieser Bereich befindet sich derzeit im Aufbau. Bitte schauen Sie später noch einmal vorbei."
  },
  "booleanAlgebra": {
    "explanation": {
      "title": "Boolesche Algebra",
      "description": "Die Boolesche Algebra ist der Zweig der Algebra, in dem die Werte der Variablen die Wahrheitswerte wahr und falsch sind, üblicherweise mit 1 bzw. 0 bezeichnet. Sie ist grundlegend für den Entwurf digitaler Schaltungen.",
      "lawsTitle": "Grundgesetze",
      "laws": {
        "identity": "<strong>Identitätsgesetz:</strong> A + 0 = A, A • 1 = A",
        "null": "<strong>Nullgesetz:</strong> A + 1 = 1, A • 0 = 0",
        "idempotent": "<strong>Idempotenzgesetz:</strong> A + A = A, A • A = A",
        "inverse": "<strong>Inversionsgesetz:</strong> A + Ā = 1, A • Ā = 0",
        "commutative": "<strong>Kommutativgesetz:</strong> A + B = B + A, A • B = B • A",
        "associative": "<strong>Assoziativgesetz:</strong> (A + B) + C = A + (B + C), (A • B) • C = A • (B • C)",
        "distributive": "<strong>Distributivgesetz:</strong> A • (B + C) = (A • B) + (A • C), A + (B • C) = (A + B) • (A + C)",
        "deMorgan": "<strong>De Morgan'sche Gesetze:</strong> <span class=\"font-mono\">(A + B)&#773; = Ā • B&#773;</span>, <span class=\"font-mono\">(A • B)&#773; = Ā + B&#773;</span>"
      }
    },
    "examples": {
      "title": "Alltagsbeispiel: Alarmanlage",
      "description": "Schauen wir uns an, wie Boolesche Algebra in einer einfachen Alarmanlage verwendet wird.",
      "scenarioTitle": "Das Szenario",
      "scenario": "Stellen Sie sich vor, ein Alarm soll ausgelöst werden, wenn entweder die Vordertür offen ist ODER das Fenster eingeschlagen ist, aber nur, wenn der Hauptschalter EIN ist.",
      "variablesTitle": "Variablen definieren",
      "variables": {
        "d": "D = Tür offen (1 wenn offen, 0 wenn zu)",
        "w": "W = Fenster kaputt (1 wenn kaputt, 0 wenn ganz)",
        "m": "M = Hauptschalter (1 wenn scharf, 0 wenn aus)",
        "a": "A = Alarm tönt (Ausgang)"
      },
      "logicTitle": "Die Logik",
      "logic": "Die Einbruchbedingung ist (Tür ODER Fenster). Der Alarm tönt nur, wenn Einbruch wahr ist UND Hauptschalter wahr ist.",
      "expression": "A = M • (D + W)"
    },
    "simulation": {
      "title": "Wahrheitstabellen-Generator",
      "description": "Geben Sie einen booleschen Ausdruck mit Großbuchstaben als Variablen ein (z. B. A, B). Verwenden Sie & oder * für AND, | oder + für OR und ! für NOT.",
      "inputLabel": "Boolescher Ausdruck",
      "generateButton": "Tabelle generieren",
      "errorTitle": "Fehler",
      "errorInvalidExpression": "Ungültiger Ausdruck. Bitte überprüfen Sie Ihre Syntax.",
      "errorNoVariables": "Keine Variablen gefunden. Bitte verwenden Sie Großbuchstaben wie A, B, C.",
      "errorTooManyVariables": "Zu viele Variablen (max. 8)."
    }
  },
  "kvMaps": {
    "explanation": {
      "title": "Karnaugh-Veitch (KV) Diagramme",
      "description": "Ein Karnaugh-Diagramm ist eine Methode zur Vereinfachung von booleschen Ausdrücken. Es ist eine gitterartige Darstellung einer Wahrheitstabelle, bei der die Zellen so angeordnet sind, dass benachbarte Zellen sich nur in einer Variablen unterscheiden. Dies ermöglicht die einfache Identifizierung von Gruppen von Einsen, die vereinfachten Termen im Endergebnis entsprechen.",
      "howItWorksTitle": "Funktionsweise",
      "steps": {
        "1": "<strong>1. Gitteraufbau:</strong> Das Diagramm ist ein 2D-Gitter. Für ein 4-Variablen-Diagramm (A, B, C, D) könnten die Zeilen mit AB und die Spalten mit CD beschriftet sein.",
        "2": "<strong>2. Gray-Code:</strong> Die Zeilen- und Spaltenindizes verwenden den Gray-Code (z. B. 00, 01, 11, 10). Dies ist entscheidend, da sich zwischen benachbarten Indizes nur ein Bit ändert, wodurch die physische Nachbarschaft der logischen Nachbarschaft entspricht.",
        "3": "<strong>3. Minterme eintragen:</strong> Füllen Sie das Diagramm mit Einsen, die den Mintermen (wahren Ausgängen) Ihrer Funktion entsprechen.",
        "4": "<strong>4. Gruppieren:</strong> Gruppieren Sie benachbarte Einsen in rechteckige Blöcke mit Größen, die Zweierpotenzen sind (1, 2, 4, 8, 16...). Das Diagramm ist zyklisch, d.h. der obere und untere Rand sind benachbart, ebenso wie der linke und rechte Rand.",
        "5": "<strong>5. Vereinfachung:</strong> Jede Gruppe repräsentiert einen vereinfachten Produktterm. Identifizieren Sie, welche Variablen innerhalb der Gruppe konstant bleiben, um den Term zu bilden. Der endgültige vereinfachte Ausdruck ist die Summe (OR) all dieser Produktterme."
      }
    },
    "examples": {
      "title": "Alltagsbeispiel: Mehrheitsbeschluss",
      "description": "KV-Diagramme eignen sich hervorragend zur Vereinfachung von Entscheidungslogik.",
      "scenarioTitle": "Das Szenario",
      "scenario": "Ein Komitee hat 3 Mitglieder (A, B, C). Ein Vorschlag wird angenommen, wenn die Mehrheit (2 oder mehr) mit JA stimmt.",
      "analysisTitle": "Analyse",
      "analysis": "Wir listen alle Fälle auf, in denen 2 oder 3 Mitglieder mit JA (1) stimmen.",
      "minterms": "Gewinnkombinationen (Minterme): (A=0, B=1, C=1), (1,0,1), (1,1,0), (1,1,1).",
      "simplificationTitle": "Vereinfachung mit KV-Diagramm",
      "simplification": "Das Eintragen dieser Einsen in ein KV-Diagramm erlaubt uns, sie zu gruppieren. Anstatt '(!A•B•C) + (A•!B•C) + (A•B•!C) + (A•B•C)' zu schreiben, zeigen uns die KV-Gruppen, dass es ausreicht, wenn A und B ja stimmen, ODER B und C, ODER A und C.",
      "result": "Ergebnis: Ausgang = (A • B) + (B • C) + (A • C)"
    },
    "simulation": {
      "title": "Interaktives 4x4 KV-Diagramm",
      "description": "Klicken Sie auf die Zellen, um deren Wert zwischen 0 und 1 umzuschalten. Die Zeilen (AB) und Spalten (CD) sind mit dem Gray-Code indiziert.",
      "resetButton": "Gitter zurücksetzen"
    }
  },
  "combinatorialCircuits": {
    "explanation": {
      "title": "Kombinatorische Schaltungen",
      "description": "Kombinatorische Logikschaltungen sind Schaltkreise, bei denen der Ausgang nur von der aktuellen Kombination der Eingänge abhängt. Im Gegensatz zu sequentiellen Schaltungen besitzen sie keinen Speicher.",
      "componentsTitle": "Häufige Komponenten",
      "components": {
        "adder": "<strong>Addierer:</strong> Schaltungen, die die Addition von Zahlen durchführen (Halbaddierer, Volladdierer).",
        "multiplexer": "<strong>Multiplexer (MUX):</strong> Wählt eines von mehreren Eingangssignalen aus und leitet es an einen einzelnen Ausgang weiter.",
        "decoder": "<strong>Decoder:</strong> Wandelt Binärinformationen von n Eingangsleitungen in 2^n eindeutige Ausgangsleitungen um.",
        "encoder": "<strong>Encoder:</strong> Führt die umgekehrte Operation eines Decoders aus."
      }
    },
    "examples": {
      "title": "Alltagsbeispiel: Musik-Wahlschalter",
      "description": "Kombinatorische Schaltungen wie Multiplexer werden überall verwendet, um Daten zu leiten.",
      "scenarioTitle": "Das Szenario: Multiplexer (MUX)",
      "scenario": "Stellen Sie sich eine Stereoanlage mit 2 Eingängen vor: Bluetooth (Eingang 0) und CD-Player (Eingang 1). Sie haben einen einzigen Schalter 'Quellwahl'.",
      "analogyTitle": "Die Analogie",
      "analogy": "Denken Sie an eine Weiche bei Eisenbahnschienen. Die Daten (Musik) sind der Zug. Die Weiche entscheidet, welches Gleis zum Lautsprecher führt.",
      "logicTitle": "Logische Operation",
      "logic": "Wenn Wahlschalter (S) 0 ist, verbindet Ausgang (Y) mit Eingang 0. Wenn Wahlschalter (S) 1 ist, verbindet Ausgang (Y) mit Eingang 1.",
      "expression": "Y = (!S • Input0) + (S • Input1)"
    },
    "simulation": {
      "title": "Volladdierer-Simulation",
      "description": "Interagieren Sie mit einem 1-Bit-Volladdierer. Schalten Sie die Eingänge (A, B, Carry In) um, um zu sehen, wie sie Summe und Carry Out beeinflussen.",
      "inputs": "Eingänge",
      "outputs": "Ausgänge",
      "truthTable": "Wahrheitstabelle"
    }
  },
  "sequentialCircuits": {
    "explanation": {
      "title": "Sequentielle Schaltungen",
      "description": "Sequentielle Schaltungen sind logische Schaltungen, bei denen der Ausgang nicht nur von den aktuellen Eingängen abhängt, sondern auch von der Historie der Eingänge. Diese Speicherfähigkeit unterscheidet sie von kombinatorischen Schaltungen.",
      "componentsTitle": "Schlüsselkonzepte & Komponenten",
      "components": {
        "memory": "<strong>Speicher / Zustand:</strong> Die gespeicherte 'Historie' wird als Zustand bezeichnet. Die Schaltung durchläuft eine Sequenz von Zuständen.",
        "clock": "<strong>Taktsignal:</strong> Die meisten sequentiellen Schaltungen sind synchron, d.h. sie ändern ihren Zustand nur zu bestimmten Zeiten, die durch ein Taktsignal definiert sind.",
        "flipflop": "<strong>Flip-Flops:</strong> Der grundlegende Baustein. Ein bistabiler Multivibrator, der 1 Bit Daten speichern kann (z.B. SR, JK, D, T Flip-Flops).",
        "counters": "<strong>Register & Zähler:</strong> Entstehen durch Verkettung von Flip-Flops, um mehrere Bits zu speichern oder Ereignisse zu zählen."
      }
    },
    "examples": {
      "title": "Alltagsbeispiel: Ampelsteuerung",
      "description": "Eine Ampel ist ein klassisches Beispiel für eine sequentielle Schaltung (Zustandsautomat).",
      "scenarioTitle": "Das Szenario",
      "scenario": "Eine Ampel schaut nicht nur auf Autosensoren; sie 'merkt' sich, welche Farbe sie gerade hat, um zu entscheiden, welche Farbe als nächstes kommt.",
      "analogyTitle": "Die Sequenz",
      "analogy": "Grün -> Gelb -> Rot -> Grün. Der Ausgang (Lichtfarbe) hängt vom aktuellen Zustand ab.",
      "logicTitle": "Zustandslogik",
      "logic": "Wenn der aktuelle Zustand GRÜN ist und der Timer abläuft, ist der nächste Zustand GELB. Wenn aktuell GELB, dann als nächstes ROT. Sie kann nicht direkt von Grün auf Rot springen, ohne Gelb zu passieren.",
      "expression": "Folgezustand = f(AktuellerZustand, Eingänge)"
    },
    "simulation": {
      "title": "D-Flip-Flop Simulation",
      "description": "Ein D-Flip-Flop (Data) übernimmt den Wert des D-Eingangs in dem Moment, in dem das Taktsignal ansteigt (Low-zu-High Flanke).",
      "controls": "Steuerung",
      "clockPulse": "Taktpuls",
      "state": "Aktueller Zustand"
    }
  },
  "automata": {
    "explanation": {
      "title": "Automaten & Endliche Zustandsautomaten",
      "description": "Ein Endlicher Automat (FSM) ist ein mathematisches Berechnungsmodell. Es ist eine abstrakte Maschine, die sich zu jedem Zeitpunkt in genau einem von einer endlichen Anzahl von Zuständen befinden kann.",
      "conceptsTitle": "Kernkonzepte",
      "concepts": {
        "state": "<strong>Zustand:</strong> Eine Bedingung oder Situation, die das System zu einem bestimmten Zeitpunkt beschreibt (z.B. 'An', 'Aus', 'Gesperrt').",
        "transition": "<strong>Übergang:</strong> Der Wechsel von einem Zustand in einen anderen, ausgelöst durch eine Eingabe.",
        "moore": "<strong>Moore-Automat:</strong> Ein FSM, bei dem die Ausgaben <em>nur</em> vom aktuellen Zustand abhängen.",
        "mealy": "<strong>Mealy-Automat:</strong> Ein FSM, bei dem die Ausgaben vom aktuellen Zustand <em>und</em> den aktuellen Eingaben abhängen."
      }
    },
    "examples": {
      "title": "Alltagsbeispiel: Drehkreuz",
      "description": "Ein Drehkreuz ist ein perfektes Beispiel für einen einfachen Endlichen Automaten mit zwei Zuständen.",
      "scenarioTitle": "Das Szenario",
      "scenario": "Ein Drehkreuz kann entweder 'Gesperrt' oder 'Entsperrt' sein. Man wirft eine Münze ein, um es zu entsperren, und drückt gegen den Bügel, um hindurchzugehen.",
      "statesTitle": "Zustände & Übergänge",
      "states": "Zustand 1: <strong>Gesperrt</strong>. (Eingabe: Drücken -> Bleibt Gesperrt. Eingabe: Münze -> Übergang zu Entsperrt).<br/>Zustand 2: <strong>Entsperrt</strong>. (Eingabe: Drücken -> Übergang zu Gesperrt. Eingabe: Münze -> Bleibt Entsperrt).",
      "diagram": "Diagramm",
      "summary": "Die Maschine hat keinen komplexen Speicher; sie weiß nur, ob sie gerade gesperrt ist oder nicht."
    },
    "simulation": {
      "title": "Automaten Simulation",
      "tabs": {
        "detector": "Sequenzdetektor (101)",
        "builder": "Eigenen Automaten bauen"
      },
      "detector": {
        "description": "Dieser Moore-Automat erkennt die binäre Sequenz '101'. Tippen Sie 0en und 1en ein. Der Zustand bewegt sich basierend auf Ihrer Eingabe. Wenn die Sequenz 101 erkannt wird, wird der Ausgang 1.",
        "currentState": "Aktueller Zustand",
        "currentOutput": "Ausgang",
        "inputSequence": "Eingabehistorie",
        "reset": "Zurücksetzen",
        "legend": {
          "s0": "S0: Start / Reset",
          "s1": "S1: '1' empfangen",
          "s2": "S2: '10' empfangen",
          "s3": "S3: '101' erkannt"
        }
      },
      "builder": {
        "description": "Ziehen Sie Zustände aus der Palette auf die Leinwand. Verbinden Sie sie, um Ihren eigenen FSM zu bauen. Doppelklicken Sie auf einen Zustand, um ihn als Endzustand zu markieren.",
        "tools": {
          "palette": "Komponenten",
          "state": "Zustand",
          "transition": "Verbindungsmodus",
          "select": "Auswahlmodus",
          "delete": "Alles löschen"
        },
        "controls": {
          "inputLabel": "Test-Eingabe (0/1)",
          "inputPlaceholder": "z.B. 0110",
          "run": "Start",
          "reset": "Zurücksetzen"
        },
        "instructions": {
          "drag": "Zustand auf Leinwand ziehen",
          "connect": "Klicke 'Verbindung', dann zwei Zustände",
          "final": "Doppelklick für Endzustand",
          "start": "Rechtsklick für Startzustand",
          "run": "0en und 1en eingeben, dann Start"
        },
        "status": {
          "idle": "Bereit",
          "running": "Läuft...",
          "accepted": "Akzeptiert!",
          "rejected": "Abgelehnt / Stecken geblieben"
        }
      }
    },
    "exercises": {
      "title": "Automaten Übungen",
      "questionCount": "Frage {current} von {total}",
      "next": "Nächste Frage",
      "prev": "Zurück",
      "check": "Überprüfen",
      "correct": "Richtig!",
      "incorrect": "Falsch. Versuchen Sie es noch einmal.",
      "q1": {
        "question": "Was unterscheidet einen Moore-Automaten von einem Mealy-Automaten?",
        "options": {
          "a": "Ein Moore-Automat hat keine Ausgänge.",
          "b": "Bei einem Moore-Automaten hängen die Ausgänge nur vom aktuellen Zustand ab.",
          "c": "Bei einem Moore-Automaten hängen die Ausgänge vom Zustand und den Eingängen ab."
        },
        "explanation": "Bei einem Moore-Automaten wird die Ausgabe ausschließlich durch den aktuellen Zustand bestimmt. Bei einem Mealy-Automaten hängt sie sowohl vom Zustand als auch von der Eingabe ab."
      },
      "q2": {
        "question": "Ein Sequenzdetektor soll '101' erkennen und befindet sich im Zustand '10'. Was passiert, wenn die nächste Eingabe '0' ist?",
        "options": {
          "a": "Er wechselt in den Erfolgszustand.",
          "b": "Er bleibt im aktuellen Zustand.",
          c: "Er wird auf den Startzustand zurückgesetzt."
        },
        "explanation": "Die Sequenz wäre '100'. Da '100' nicht der Anfang von '101' ist, wird der Automat auf den Anfangszustand zurückgesetzt."
      },
      "q3": {
        "question": "Ein Endlicher Automat (FSM) besteht aus Zuständen, Eingaben, Ausgaben und...?",
        "options": {
          "a": "Einem unendlichen Band zur Speicherung.",
          "b": "Einer Übergangsfunktion.",
          "c": "Einem Zufallszahlengenerator."
        },
        "explanation": "Ein FSM wird durch seine Zustände, Eingaben, Ausgaben, den Startzustand und eine Übergangsfunktion definiert, die (Zustand, Eingabe) -> Nächster Zustand abbildet."
      }
    }
  }
}
