import type { WeddingEvent } from "@/types/wedding";

const JAKARTA_OFFSET = "+07:00";
const TIME_ZONE = "Asia/Jakarta";

function toUtcDate(eventDate: string, eventTime: string): Date {
  return new Date(`${eventDate}T${eventTime}:00${JAKARTA_OFFSET}`);
}

function formatCalendarDate(date: Date): string {
  return date.toISOString().replace(/[-:]|\.\d{3}/g, "");
}

export function createGoogleCalendarUrl(event: WeddingEvent, coupleNames: string): string {
  const start = toUtcDate(event.tanggal, event.jamMulai);
  const end = toUtcDate(event.tanggal, event.jamSelesai);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.judul,
    dates: `${formatCalendarDate(start)}/${formatCalendarDate(end)}`,
    details: `Undangan ${event.judul} ${coupleNames}.`,
    location: `${event.namaTempat}, ${event.alamat}`,
    ctz: TIME_ZONE,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
