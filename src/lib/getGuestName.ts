const FALLBACK_NAME = "Tamu Undangan";

function titleCaseName(value: string): string {
  return value
    .toLocaleLowerCase("id-ID")
    .split(" ")
    .map((word) =>
      word
        .split(/([-'’])/)
        .map((part) =>
          part.length > 0 && !/^[-'’]$/.test(part)
            ? part.charAt(0).toLocaleUpperCase("id-ID") + part.slice(1)
            : part,
        )
        .join(""),
    )
    .join(" ");
}

export function getGuestName(rawName: string | null | undefined): string {
  if (!rawName) return FALLBACK_NAME;

  let decodedName = rawName.replace(/\+/g, " ");

  try {
    decodedName = decodeURIComponent(decodedName);
  } catch {
    // Gunakan nilai awal ketika encoding URL tidak valid.
  }

  const safeName = decodedName
    .replace(/<[^>]*>/g, " ")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);

  return safeName ? titleCaseName(safeName) : FALLBACK_NAME;
}
