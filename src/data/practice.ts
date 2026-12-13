import type { LesenHoerenTask } from '../types';

export const practiceTasks: LesenHoerenTask[] = [
  { id: 'flohmarkt', mode: 'lesen', level: 'A1', title: 'Flohmarkt im Stadtteil', passage: 'Am Samstag findet von 10 bis 15 Uhr ein Flohmarkt auf dem Schulhof statt. Der Eintritt ist frei. Wer selbst etwas verkaufen möchte, meldet sich bis Donnerstag per E-Mail an. Bei starkem Regen findet der Markt in der Turnhalle statt.', questions: [
    { prompt: 'Besucher müssen Eintritt bezahlen.', options: ['Richtig', 'Falsch'], answer: 1, explanation: 'Der Eintritt ist frei.' },
    { prompt: 'Bis wann müssen sich Verkäufer anmelden?', options: ['Bis Donnerstag', 'Bis Samstag', 'Bis Sonntag'], answer: 0, explanation: 'Die Anmeldung muss bis Donnerstag erfolgen.' },
  ] },
  { id: 'hausordnung', mode: 'lesen', level: 'A2', title: 'Hausordnung', passage: 'Die Nachtruhe beginnt um 22 Uhr und endet um 7 Uhr. Fahrräder dürfen im Fahrradkeller oder draußen am Fahrradständer abgestellt werden. Das Treppenhaus muss frei bleiben. Sperrmüll muss bei der Stadt angemeldet werden und darf nicht neben den Mülltonnen stehen.', questions: [
    { prompt: 'Wo darf man ein Fahrrad abstellen?', options: ['Im Treppenhaus', 'Im Fahrradkeller', 'Neben den Mülltonnen'], answer: 1, explanation: 'Der Fahrradkeller und der Fahrradständer sind erlaubt.' },
    { prompt: 'Die Nachtruhe dauert bis 7 Uhr.', options: ['Richtig', 'Falsch'], answer: 0, explanation: 'Die Nachtruhe gilt von 22 bis 7 Uhr.' },
  ] },
  { id: 'wohngeld', mode: 'lesen', level: 'B1', title: 'Ein Schreiben vom Amt', passage: 'Vielen Dank für Ihren Antrag. Für die Bearbeitung benötigen wir noch eine Kopie Ihres Mietvertrags und den Nachweis über die letzte Mietzahlung. Sie können beide Unterlagen bis zum 18. März über unser Online-Portal hochladen oder per Post zusenden. Falls Sie mehr Zeit benötigen, melden Sie sich bitte vor Ablauf der Frist.', questions: [
    { prompt: 'Was fehlt außer dem Mietvertrag?', options: ['Ein Nachweis über die letzte Mietzahlung', 'Eine Kopie des Ausweises', 'Eine Einladung zum Termin'], answer: 0, explanation: 'Die Behörde braucht auch den Zahlungsnachweis.' },
    { prompt: 'Die Unterlagen können nur per Post geschickt werden.', options: ['Richtig', 'Falsch'], answer: 1, explanation: 'Auch das Online-Portal ist möglich.' },
  ] },
  { id: 'bahnhof', mode: 'hoeren', level: 'A1', title: 'Durchsage am Bahnhof', passage: 'Achtung, eine Durchsage. Die Regionalbahn nach Augsburg fährt heute von Gleis sieben statt von Gleis drei. Die Abfahrt ist wegen einer technischen Störung zehn Minuten später als geplant. Der Zug nach Ingolstadt fährt pünktlich.', questions: [
    { prompt: 'Von welchem Gleis fährt der Zug nach Augsburg?', options: ['Gleis 3', 'Gleis 7', 'Gleis 10'], answer: 1, explanation: 'Die Durchsage nennt Gleis sieben.' },
    { prompt: 'Der Zug nach Ingolstadt ist verspätet.', options: ['Richtig', 'Falsch'], answer: 1, explanation: 'Der Zug nach Ingolstadt fährt pünktlich.' },
  ] },
  { id: 'praxis', mode: 'hoeren', level: 'A2', title: 'Nachricht der Arztpraxis', passage: 'Guten Tag, hier ist die Praxis Dr. Braun. Ihr Termin am Mittwoch um neun Uhr muss leider verschoben werden. Wir können Ihnen am Donnerstag um elf Uhr einen neuen Termin anbieten. Bitte rufen Sie uns heute bis sechzehn Uhr zurück, damit wir den Termin bestätigen können.', questions: [
    { prompt: 'Wann ist der vorgeschlagene neue Termin?', options: ['Mittwoch um 9 Uhr', 'Donnerstag um 11 Uhr', 'Donnerstag um 16 Uhr'], answer: 1, explanation: 'Die Praxis bietet Donnerstag um elf Uhr an.' },
    { prompt: 'Was soll die Person heute tun?', options: ['Zur Praxis kommen', 'Eine E-Mail schreiben', 'Die Praxis anrufen'], answer: 2, explanation: 'Die Praxis bittet um einen Rückruf bis 16 Uhr.' },
  ] },
  { id: 'kollegen', mode: 'hoeren', level: 'B1', title: 'Ein Gespräch unter Kollegen', passage: 'Mara, kannst du am Freitag meinen Frühdienst übernehmen? Ich habe einen Termin bei der Ausländerbehörde. Am Freitag kann ich erst ab zwölf Uhr, aber ich könnte am Donnerstag für dich einspringen. Das hilft mir leider nicht. Ich frage noch Tim. Falls er absagt, können wir unsere Teamleitung um Hilfe bitten.', questions: [
    { prompt: 'Warum möchte eine Person den Frühdienst tauschen?', options: ['Wegen eines Arzttermins', 'Wegen eines Termins bei einer Behörde', 'Wegen einer Reise'], answer: 1, explanation: 'Die Person hat einen Termin bei der Ausländerbehörde.' },
    { prompt: 'Wen möchte die Person zuerst noch fragen?', options: ['Tim', 'Die Teamleitung', 'Mara'], answer: 0, explanation: 'Zuerst fragt sie Tim. Die Teamleitung ist die nächste Möglichkeit.' },
  ] },
];
