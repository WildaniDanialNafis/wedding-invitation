"use client";

import { useState } from "react";

export default function CopyButton({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [status, setStatus] = useState("");

  async function copyValue() {
    try {
      if (navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(value);
          setStatus("Tersalin");
          return;
        } catch {
          // Coba fallback untuk browser atau izin clipboard yang membatasi akses.
        }
      }

      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = value;
      temporaryInput.readOnly = true;
      temporaryInput.className = "copy-button__fallback";
      temporaryInput.setAttribute("aria-hidden", "true");
      document.body.appendChild(temporaryInput);
      let copied = false;

      try {
        temporaryInput.select();
        copied = document.execCommand("copy");
      } finally {
        temporaryInput.remove();
      }

      if (!copied) throw new Error("Clipboard copy is unavailable");
      setStatus("Tersalin");
    } catch {
      setStatus("Gagal menyalin");
    }
  }

  return (
    <span className="copy-button">
      <button
        className="copy-button__action"
        type="button"
        onClick={copyValue}
        aria-label={`Salin nomor rekening ${label}`}
      >
        Salin Nomor
      </button>
      <span className="copy-button__status" aria-live="polite">
        {status}
      </span>
    </span>
  );
}
