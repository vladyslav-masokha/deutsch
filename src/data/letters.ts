import type { BriefTask } from '../types';

export const letters: BriefTask[] = [
  {
    id: 'kurs', title: 'Entschuldigung für den Deutschkurs', register: 'Sie',
    scenario: 'Sie können am Donnerstag nicht zum Deutschkurs kommen. Schreiben Sie eine E-Mail an Ihre Kursleiterin, Frau Weber.',
    points: [
      { label: 'Warum Sie schreiben', clues: ['nicht zum', 'nicht kommen', 'teilnehmen', 'fehlen'] },
      { label: 'Grund für Ihre Abwesenheit', clues: ['arzt', 'krank', 'termin', 'untersuchung'] },
      { label: 'Wann Sie wieder am Kurs teilnehmen', clues: ['am freitag', 'am montag', 'nächsten', 'wieder dabei'] },
      { label: 'Bitte um die Hausaufgaben', clues: ['hausaufgaben', 'aufgaben schicken', 'material'] },
    ],
    sample: 'Sehr geehrte Frau Weber,\n\nich schreibe Ihnen, weil ich am Donnerstag leider nicht zum Deutschkurs kommen kann. Ich habe an diesem Nachmittag einen wichtigen Arzttermin, den ich nicht verschieben kann. Bitte entschuldigen Sie mein Fehlen. Voraussichtlich bin ich am Freitag wieder im Unterricht. Könnten Sie mir bitte die Hausaufgaben und, wenn möglich, die Seiten aus dem Kursbuch per E-Mail schicken? Dann kann ich den Stoff am Abend zu Hause nachholen und mich auf die nächste Stunde vorbereiten.\n\nVielen Dank für Ihre Hilfe und Ihr Verständnis.\n\nMit freundlichen Grüßen\nVladyslav Masokha',
  },
  {
    id: 'termin', title: 'Einen Arzttermin verschieben', register: 'Sie',
    scenario: 'Sie haben nächste Woche einen Termin in der Praxis von Dr. Braun. Zur vereinbarten Zeit müssen Sie arbeiten. Schreiben Sie an das Praxisteam.',
    points: [
      { label: 'Datum und Uhrzeit des alten Termins', clues: ['uhr', 'vereinbart', 'dienstag', 'mittwoch'] },
      { label: 'Grund für die Absage', clues: ['arbeit', 'schicht', 'dienst', 'beruflich'] },
      { label: 'Vorschlag für einen neuen Termin', clues: ['donnerstag', 'freitag', 'vormittag', 'nachmittag', 'neuen termin'] },
      { label: 'Wie die Praxis Sie erreichen kann', clues: ['telefon', 'erreichen', 'e-mail', 'rufen sie'] },
    ],
    sample: 'Sehr geehrte Damen und Herren,\n\nich habe am Dienstag um 14 Uhr einen Termin bei Dr. Braun. Leider muss ich an diesem Nachmittag kurzfristig eine Schicht übernehmen. Deshalb kann ich den vereinbarten Termin nicht wahrnehmen und bitte um Entschuldigung. Wäre am Donnerstagvormittag oder am Freitag nach 15 Uhr ein Termin frei? Wenn diese Zeiten schon belegt sind, können Sie mir gern einen anderen Vorschlag machen. Sie erreichen mich per E-Mail oder telefonisch. Meine Telefonnummer liegt Ihnen bereits vor.\n\nVielen Dank für Ihre Unterstützung.\n\nMit freundlichen Grüßen\nVladyslav Masokha',
  },
  {
    id: 'wohnung', title: 'Beschwerde an den Vermieter', register: 'Sie',
    scenario: 'Die Heizung in Ihrer Wohnung funktioniert seit einigen Tagen nicht. Schreiben Sie Ihrem Vermieter, Herrn Keller.',
    points: [
      { label: 'Was kaputt ist', clues: ['heizung', 'heizkörper'] },
      { label: 'Seit wann das Problem besteht', clues: ['seit', 'tagen', 'montag'] },
      { label: 'Welche Folgen das Problem für Sie hat', clues: ['kalt', 'temperatur', 'frieren', 'schlafen'] },
      { label: 'Was der Vermieter tun soll und wann Sie Zeit haben', clues: ['reparier', 'handwerker', 'techniker', 'vorbeikommen'] },
    ],
    sample: 'Sehr geehrter Herr Keller,\n\nich schreibe Ihnen, weil die Heizung in meiner Wohnung nicht mehr funktioniert. Seit Montag bleiben die Heizkörper im Schlaf- und Wohnzimmer kalt. Besonders abends ist die Wohnung so kalt, dass ich nur mit zwei Decken schlafen kann. Könnten Sie bitte möglichst bald einen Handwerker schicken? Am Dienstag bin ich ab 15 Uhr zu Hause. Am Mittwoch könnte ich auch vormittags einen Termin wahrnehmen. Bitte teilen Sie mir kurz mit, wann jemand vorbeikommen kann.\n\nVielen Dank für Ihre Hilfe.\n\nMit freundlichen Grüßen\nVladyslav Masokha',
  },
  {
    id: 'einladung', title: 'Eine Einladung beantworten', register: 'du',
    scenario: 'Deine Nachbarin Lena lädt dich am Samstag zu ihrem Geburtstag ein. Schreib ihr eine Nachricht.',
    points: [
      { label: 'Für die Einladung danken und zusagen', clues: ['danke', 'gern', 'komme', 'einladung'] },
      { label: 'Sagen, wann du ankommst', clues: ['gegen', 'uhr', 'nach der arbeit', 'ankommen'] },
      { label: 'Anbieten, etwas mitzubringen', clues: ['mitbringen', 'kuchen', 'salat', 'getränke'] },
      { label: 'Eine Frage zur Feier stellen', clues: ['?', 'findet', 'wo', 'soll ich'] },
    ],
    sample: 'Liebe Lena,\n\nvielen Dank für deine Einladung! Ich komme sehr gern zu deinem Geburtstag und freue mich schon darauf, die anderen Nachbarn wiederzusehen. Ich arbeite am Samstag bis 16 Uhr und kann deshalb erst gegen 17 Uhr bei dir sein. Wenn du möchtest, bringe ich einen selbst gebackenen Kuchen mit. Ich könnte auch noch ein paar Getränke besorgen. Findet die Feier bei dir in der Wohnung oder unten im Garten statt? Sag mir einfach kurz Bescheid, damit ich direkt zum richtigen Ort komme.\n\nLiebe Grüße\nVladyslav',
  },
];

export const letterPhrases = {
  Sie: [
    ['Звертання', 'Sehr geehrte Damen und Herren,'],
    ['Вступ', 'ich schreibe Ihnen, weil …'],
    ['Прохання', 'Könnten Sie mir bitte …?'],
    ['Вибачення', 'Bitte entschuldigen Sie, dass …'],
    ['Завершення', 'Mit freundlichen Grüßen'],
  ],
  du: [
    ['Звертання', 'Liebe Lena,'],
    ['Вступ', 'vielen Dank für deine Nachricht.'],
    ['Прохання', 'Kannst du mir bitte …?'],
    ['Вибачення', 'Es tut mir leid, dass …'],
    ['Завершення', 'Liebe Grüße'],
  ],
} as const;
