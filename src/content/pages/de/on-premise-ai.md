---
title: On-Premise-KI auf Ihren eigenen Servern
description: 'On-Premise-KI: lokale Modelle, private Dokumentensuche und Container auf Ihren Servern. Ihre Daten bleiben im Netzwerk, der Quellcode gehört Ihnen.'
nav: On-Premise-KI
h1: 'On-Premise-KI: Ihre Modelle, Ihre Server, Ihre Daten'
sub: 'Wir installieren KI-Systeme auf einer Infrastruktur, die Sie kontrollieren: lokale Modelle, private Dokumentensuche und eine Oberfläche für Ihr Team. Zu keinem Zeitpunkt gehen Daten an einen externen KI-Anbieter.'
service:
  name: 'On-Premise-KI: Ihre Modelle, Ihre Server, Ihre Daten'
  type: On-Premise-KI
status: draft
source: 'cc2aab070a'
updated: '2026-12-22'
faq:
- q: Was bedeutet On-Premise-KI?
  a: Modell, Suchschicht und Anwendung laufen auf Servern, die Ihnen gehören oder die Sie kontrollieren. Ihre Daten werden nicht zur Verarbeitung an einen externen KI-Anbieter gesendet.
- q: Sind lokale Modelle gut genug?
  a: Für viele Aufgaben wie Dokumentensuche, Zusammenfassungen und Textentwürfe funktionieren Open-Weight-Modelle gut. Wir testen vor dem Start mit Ihren eigenen Dokumenten gegen einen vereinbarten Referenzdatensatz, statt uns auf allgemeine Benchmarks zu verlassen.
- q: Wie lange dauert es?
  a: Audit und Backlog dauern etwa eine Woche. Eine erste produktive Automatisierung dauert 2 bis 4 Wochen, On-Premise-Installationen benötigen 1 bis 2 Wochen zusätzlich für die Infrastruktur. Zeitpläne werden vor Beginn vereinbart.
- q: Erhalten wir den Quellcode?
  a: Ja. Quellcode, Dokumentation und Runbook werden an Sie übergeben, damit Ihr Team das System pflegen und erweitern kann.
- q: Sind wir damit automatisch konform?
  a: Es unterstützt die Compliance, weil Daten in Ihrer Umgebung bleiben. Ob Ihre gesamte Umgebung eine bestimmte Vorschrift erfüllt, klären Ihre Rechts- und Sicherheitsberater.
related:
- page: ai-agents
  label: KI-Agenten und Automatisierung
  note: Für Chat, Sprache und Workflows
- page: ai-product-management
  label: KI-Produktmanagement
  note: Für Umfang, Evaluierung und Rollout
- page: white-label
  note: On-Premise-KI unter Ihrer Marke anbieten
- page: product-audit
  label: Produkt-Audit
  note: Den besten ersten Anwendungsfall finden
---

## Wann Cloud-KI die falsche Wahl ist

Wenn Sie einen Cloud-KI-Dienst nutzen, werden Ihre Daten auf der Infrastruktur des Anbieters und zu dessen Bedingungen verarbeitet. Für viele Unternehmen ist das in Ordnung. Für Mandantenunterlagen, Patientenakten, Finanzdaten oder interne Forschung möglicherweise nicht.

Eine Private Cloud hält Daten in Ihrem Mandanten, hängt aber weiter vom Anbieter ab. On-Premise bleiben Modell, Daten und Verarbeitung auf Hardware, die Ihnen gehört.

## Wo es eingesetzt wird

- Recht und Beratung: Vertragsanalyse und Dokumentensuche unter Mandantengeheimnis.
- Gesundheitswesen: Zusammenfassungen und Suche in Akten, die die Organisation nicht verlassen dürfen.
- Finanzwesen: Dokumentenverarbeitung und Compliance-Unterstützung auf internen Daten.
- Jedes Unternehmen: ein interner Wissensassistent für die eigene Dokumentation.
- Industrie und Betrieb: Berichte und Anomalieerkennung auf Produktionsdaten, auch in Netzen ohne Internetzugang.
- Öffentlicher Sektor: interne Werkzeuge, bei denen Daten unter eigener Kontrolle bleiben.

Compliance hängt von Ihrer gesamten Umgebung ab, nicht von einer Komponente. Wir planen nach Ihren Anforderungen, und Ihre Juristen bestätigen, dass sie erfüllt sind.

## Was wir installieren

- Modelle: Open-Weight-Modelle verschiedener Größen, lokal betrieben, zum Beispiel mit Ollama oder vLLM. Die Wahl hängt von Aufgabe und Hardware ab.
- Suche: private Dokumentenaufnahme und Suche über PDF, Word und strukturierte Daten, mit lokalem Vektorspeicher.
- Anwendung: Oberfläche und API für Ihr Team, bei Bedarf mit Single Sign-on und rollenbasiertem Zugriff.
- Betrieb: Container, lokales Monitoring und Logs ohne externe Übertragung, Modellversionierung mit Rollback und ein Runbook.

## Welche Hardware Sie brauchen

Wir prüfen zuerst, was Sie bereits haben. Die folgenden Stufen sind Richtwerte und werden mit Ihrer Last getestet:

- Einstieg: eine einzelne Workstation-GPU für kleinere, komprimierte Modelle und eine begrenzte Nutzerzahl.
- Produktion: ein Server mit einer oder zwei Rechenzentrums-GPUs für mittelgroße Modelle, viele Nutzer und geringe Latenz.
- Hoher Durchsatz oder isolierte Netze: Server mit mehreren GPUs oder viel Arbeitsspeicher für die größten Modelle.

Neue Hardware empfehlen wir nur, wenn die Aufgabe sie erfordert.

## So gehen wir vor

1. **Prüfen** Hardware, Netzwerk und Compliance-Anforderungen. Daraus ergibt sich der Stack.
2. **Entwerfen** Ein Architekturdokument, das freigegeben wird, bevor Code entsteht.
3. **Bauen und testen** Eine Staging-Umgebung, die der Produktion entspricht, mit Benchmarks und Sicherheitsprüfung.
4. **Installieren** Containerisierte Installation auf Ihrer Infrastruktur. On-Premise kommen 1 bis 2 Wochen für die Infrastruktur zu den 2 bis 4 Wochen für eine erste Automatisierung hinzu.
5. **Übergeben** Dokumentation, Runbook und Schulung. Der Quellcode geht an Sie.

## Für wen das passt

- Organisationen mit Vorschriften oder Verträgen, die den Ort der Datenverarbeitung einschränken.
- Teams, die nicht von einem einzigen KI-Anbieter abhängen möchten.

Es passt nicht, wenn Cloud-KI für Ihre Daten zulässig ist und ein schneller Start am wichtigsten ist. Dann ist die Cloud günstiger und schneller, und das sagen wir Ihnen auch.
