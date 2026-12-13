import type { Article, Level, WordItem } from '../types';

const nouns: [string, Article, string, string, string, string, Level][] = [
  ['Termin', 'der', 'Termine', 'зустріч за записом', 'Ich habe morgen einen Termin beim Arzt.', 'Gesundheit', 'A1'],
  ['Wohnung', 'die', 'Wohnungen', 'квартира', 'Meine Wohnung ist in der Nähe vom Bahnhof.', 'Wohnen', 'A1'],
  ['Ticket', 'das', 'Tickets', 'квиток', 'Ich kaufe ein Ticket für die U-Bahn.', 'Verkehr', 'A1'],
  ['Bahnhof', 'der', 'Bahnhöfe', 'вокзал', 'Wir treffen uns vor dem Bahnhof.', 'Verkehr', 'A1'],
  ['Familie', 'die', 'Familien', 'сім’я', 'Meine Familie wohnt in der Ukraine.', 'Alltag', 'A1'],
  ['Gemüse', 'das', '—', 'овочі', 'Ich kaufe frisches Gemüse auf dem Markt.', 'Einkaufen', 'A1'],
  ['Nachbar', 'der', 'Nachbarn', 'сусід', 'Mein Nachbar hilft mir oft.', 'Wohnen', 'A1'],
  ['Haltestelle', 'die', 'Haltestellen', 'зупинка', 'Die nächste Haltestelle ist gleich um die Ecke.', 'Verkehr', 'A2'],
  ['Einladung', 'die', 'Einladungen', 'запрошення', 'Vielen Dank für deine Einladung.', 'Briefe', 'A2'],
  ['Missverständnis', 'das', 'Missverständnisse', 'непорозуміння', 'Wir haben das Missverständnis im Gespräch geklärt.', 'Sprechen', 'B1'],
  ['Mietvertrag', 'der', 'Mietverträge', 'договір оренди', 'Bitte schicken Sie mir eine Kopie des Mietvertrags.', 'Wohnen', 'B1'],
  ['Beschwerde', 'die', 'Beschwerden', 'скарга', 'Ich möchte eine Beschwerde einreichen.', 'Briefe', 'B1'],
  ['Unterlage', 'die', 'Unterlagen', 'документ', 'Welche Unterlagen muss ich mitbringen?', 'Behörden', 'A2'],
  ['Zeugnis', 'das', 'Zeugnisse', 'свідоцтво', 'Bitte legen Sie Ihr letztes Zeugnis vor.', 'Behörden', 'B1'],
  ['Ausflug', 'der', 'Ausflüge', 'поїздка, екскурсія', 'Am Samstag machen wir einen Ausflug.', 'Sprechen', 'A2'],
  ['Erfahrung', 'die', 'Erfahrungen', 'досвід', 'Welche Erfahrungen haben Sie damit gemacht?', 'Sprechen', 'A2'],
  ['Konto', 'das', 'Konten', 'рахунок', 'Ich möchte ein Konto eröffnen.', 'Alltag', 'A2'],
  ['Frist', 'die', 'Fristen', 'строк, дедлайн', 'Die Frist endet am kommenden Montag.', 'Behörden', 'B1'],
  ['Vorschlag', 'der', 'Vorschläge', 'пропозиція', 'Dein Vorschlag gefällt mir.', 'Sprechen', 'A2'],
  ['Schicht', 'die', 'Schichten', 'робоча зміна', 'Kannst du am Freitag meine Schicht übernehmen?', 'Alltag', 'B1'],
];
const phrases: [string, string, string, string, Level][] = [
  ['einkaufen', 'робити покупки', 'Ich kaufe am Samstag ein.', 'Einkaufen', 'A1'],
  ['mitbringen', 'принести із собою', 'Soll ich etwas mitbringen?', 'Alltag', 'A1'],
  ['teilnehmen', 'брати участь', 'Ich nehme am Deutschkurs teil.', 'Alltag', 'A2'],
  ['verschieben', 'перенести', 'Könnten Sie den Termin verschieben?', 'Gesundheit', 'A2'],
  ['Bescheid geben', 'повідомити', 'Gib mir bitte bis morgen Bescheid.', 'Sprechen', 'A2'],
  ['sich entschuldigen', 'вибачитися', 'Ich möchte mich für die Verspätung entschuldigen.', 'Briefe', 'A2'],
  ['in Betracht ziehen', 'розглянути як варіант', 'Wir könnten auch den Bus in Betracht ziehen.', 'Sprechen', 'B1'],
  ['einen Antrag stellen', 'подати заяву', 'Ich möchte einen Antrag auf Wohngeld stellen.', 'Behörden', 'B1'],
  ['Mit freundlichen Grüßen', 'З повагою', 'Mit freundlichen Grüßen, Vladyslav Masokha', 'Briefe', 'A2'],
  ['Könnten Sie mir bitte …?', 'Чи могли б Ви мені …?', 'Könnten Sie mir bitte die Unterlagen schicken?', 'Briefe', 'A2'],
  ['Ich schlage vor, dass …', 'Я пропоную, щоб …', 'Ich schlage vor, dass wir uns um zehn treffen.', 'Sprechen', 'B1'],
  ['Meiner Meinung nach …', 'На мою думку …', 'Meiner Meinung nach ist die U-Bahn schneller.', 'Sprechen', 'B1'],
];

export const builtInWords: WordItem[] = [
  ...nouns.map(([word, article, plural, translation, example, category, level], index) => ({ id: 'noun-' + index, word, article, plural, translation, example, category, level })),
  ...phrases.map(([word, translation, example, category, level], index) => ({ id: 'expression-' + index, word, translation, example, category, level })),
];
