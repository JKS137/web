export function formatHijri(date: Date, locale = 'en') {
  return new Intl.DateTimeFormat(locale, {
    calendar: 'islamic-umalqura',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}
