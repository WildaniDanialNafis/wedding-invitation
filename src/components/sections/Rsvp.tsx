"use client";

import { useState, type FormEvent } from "react";
import type { RsvpSubmission } from "@/types/wedding";

export async function submitRsvp(submission: RsvpSubmission): Promise<void> {
  console.log("RSVP submission:", submission);
}

export default function Rsvp() {
  const [nama, setNama] = useState("");
  const [kehadiran, setKehadiran] = useState<RsvpSubmission["kehadiran"]>("Hadir");
  const [jumlahTamu, setJumlahTamu] = useState(1);
  const [status, setStatus] = useState<"idle" | "sending" | "terkirim" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    try {
      await submitRsvp({
        nama: nama.trim(),
        kehadiran,
        jumlahTamu: kehadiran === "Hadir" ? jumlahTamu : 0,
      });
      setStatus("terkirim");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title">
      <h2 className="rsvp__title" id="rsvp-title">
        Konfirmasi Kehadiran
      </h2>
      <form className="rsvp__form" onSubmit={handleSubmit}>
        <div className="rsvp__field">
          <label className="rsvp__label" htmlFor="rsvp-name">
            Nama
          </label>
          <input
            className="rsvp__input"
            id="rsvp-name"
            name="nama"
            type="text"
            autoComplete="name"
            value={nama}
            onChange={(event) => setNama(event.target.value)}
            required
          />
        </div>

        <fieldset className="rsvp__attendance">
          <legend className="rsvp__legend">Konfirmasi kehadiran</legend>
          {(["Hadir", "Tidak Hadir", "Masih Ragu"] as const).map((option) => (
            <div className="rsvp__radio-option" key={option}>
              <input
                className="rsvp__radio"
                id={`rsvp-${option.toLocaleLowerCase("id-ID").replace(/\s+/g, "-")}`}
                name="kehadiran"
                type="radio"
                value={option}
                checked={kehadiran === option}
                onChange={() => setKehadiran(option)}
                required
              />
              <label
                className="rsvp__radio-label"
                htmlFor={`rsvp-${option.toLocaleLowerCase("id-ID").replace(/\s+/g, "-")}`}
              >
                {option}
              </label>
            </div>
          ))}
        </fieldset>

        <div className="rsvp__field">
          <label className="rsvp__label" htmlFor="rsvp-guests">
            Jumlah tamu
          </label>
          <input
            className="rsvp__input"
            id="rsvp-guests"
            name="jumlahTamu"
            type="number"
            min={1}
            max={5}
            autoComplete="off"
            value={jumlahTamu}
            onChange={(event) => setJumlahTamu(Number(event.target.value))}
            disabled={kehadiran === "Tidak Hadir"}
            required={kehadiran === "Hadir"}
          />
        </div>

        <button
          className="rsvp__submit"
          type="submit"
          disabled={status === "sending" || status === "terkirim"}
        >
          {status === "sending" ? "Mengirim..." : "Kirim RSVP"}
        </button>
        <p className="rsvp__feedback" aria-live="polite">
          {status === "terkirim" && "RSVP berhasil terkirim. Terima kasih."}
          {status === "error" && "RSVP belum berhasil dikirim. Silakan coba lagi."}
        </p>
      </form>
    </section>
  );
}
