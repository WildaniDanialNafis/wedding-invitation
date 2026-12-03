import type { WeddingEvent } from "@/types/wedding";

const JAKARTA_OFFSET = "+07:00";
const TIME_ZONE = "Asia/Jakarta";

function toUtcDate(eventDate: string, eventTime: string): Date {
  return new Date(`${eventDate}T${eventTime}:00${JAKARTA_OFFSET}`);
}

function formatCalendarDate(date: Date): string {
  return date.toISOString().replace(/[-:]|\.\d{3}/g, "");
}

function escapeCalendarText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function createGoogleCalendarUrl(event: WeddingEvent): string {
  const start = toUtcDate(event.tanggal, event.jamMulai);
  const end = toUtcDate(event.tanggal, event.jamSelesai);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.judul,
    dates: `${formatCalendarDate(start)}/${formatCalendarDate(end)}`,
    details: `Undangan ${event.judul} Raka & Alya.`,
    location: `${event.namaTempat}, ${event.alamat}`,
    ctz: TIME_ZONE,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function createIcsContent(event: WeddingEvent): string {
  const start = toUtcDate(event.tanggal, event.jamMulai);
  const end = toUtcDate(event.tanggal, event.jamSelesai);
  const stamp = formatCalendarDate(new Date());
  const uid = `${event.tanggal}-${event.jamMulai.replace(":", "")}-raka-alya@undangan.local`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Undangan Raka dan Alya//ID",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${formatCalendarDate(start)}`,
    `DTEND:${formatCalendarDate(end)}`,
    `SUMMARY:${escapeCalendarText(event.judul)}`,
    `DESCRIPTION:${escapeCalendarText(`Undangan ${event.judul} Raka & Alya.`)}`,
    `LOCATION:${escapeCalendarText(`${event.namaTempat}, ${event.alamat}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcsFile(event: WeddingEvent): void {
  const file = new Blob([createIcsContent(event)], {
    type: "text/calendar;charset=utf-8",
  });
  const fileUrl = URL.createObjectURL(file);
  const link = document.createElement("a");

  link.href = fileUrl;
  link.download = `${event.judul.toLocaleLowerCase("id-ID").replace(/\s+/g, "-")}.ics`;
  link.click();
  URL.revokeObjectURL(fileUrl);
}
