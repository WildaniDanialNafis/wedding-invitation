"use client";

import { useState, type FormEvent } from "react";
import type { RsvpSubmission } from "@/types/wedding";

export async function submitRsvp(submission: RsvpSubmission): Promise<void> {
  // Integration point for a future API or Google Sheets connection.
  console.log("RSVP preview:", submission);
}

type Attendance = RsvpSubmission["kehadiran"] | "";
type SubmissionStatus = "idle" | "sending" | "previewed" | "error" | "invalid";

export default function Rsvp() {
  const [nama, setNama] = useState("");
  const [kehadiran, setKehadiran] = useState<Attendance>("");
  const [jumlahTamu, setJumlahTamu] = useState(1);
  const [status, setStatus] = useState<SubmissionStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!nama.trim() || !kehadiran) {
      setStatus("invalid");
      return;
    }

    setStatus("sending");

    try {
      await submitRsvp({
        nama: nama.trim(),
        kehadiran,
        jumlahTamu: kehadiran === "Hadir" ? jumlahTamu : 0,
      });
      setStatus("previewed");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title">
      <h2 className="rsvp__title" id="rsvp-title">
        Konfirmasi Kehadiran
      </h2>
      <p className="rsvp__intro">
        Mohon sampaikan jawaban agar keluarga kami dapat menyiapkan tempat dengan baik.
      </p>
      <form className="rsvp__form" onSubmit={handleSubmit}>
        <div className="rsvp__field rsvp__field--name">
          <label className="rsvp__label" htmlFor="rsvp-name">
            Nama lengkap
          </label>
          <input
            className="rsvp__input"
            id="rsvp-name"
            name="nama"
            type="text"
            autoComplete="name"
            maxLength={100}
            value={nama}
            onChange={(event) => {
              setNama(event.target.value);
              setStatus("idle");
            }}
            required
          />
        </div>

        <fieldset className="rsvp__attendance">
          <legend className="rsvp__legend">Apakah Anda akan hadir?</legend>
          {(["Hadir", "Tidak Hadir", "Masih Ragu"] as const).map((option) => {
            const optionId = `rsvp-${option.toLocaleLowerCase("id-ID").replace(/\s+/g, "-")}`;

            return (
              <div className="rsvp__radio-option" key={option}>
                <input
                  className="rsvp__radio"
                  id={optionId}
                  name="kehadiran"
                  type="radio"
                  value={option}
                  checked={kehadiran === option}
                  onChange={() => {
                    setKehadiran(option);
                    setStatus("idle");
                  }}
                  required
                />
                <label className="rsvp__radio-label" htmlFor={optionId}>
                  {option}
                </label>
              </div>
            );
          })}
        </fieldset>

        <div className="rsvp__field rsvp__field--guests">
          <label className="rsvp__label" htmlFor="rsvp-guests">
            Jumlah orang yang hadir
          </label>
          <input
            className="rsvp__input"
            id="rsvp-guests"
            name="jumlahTamu"
            type="number"
            min={1}
            inputMode="numeric"
            autoComplete="off"
            aria-describedby="rsvp-guests-help"
            value={jumlahTamu}
            onChange={(event) => setJumlahTamu(Math.max(1, Number(event.target.value)))}
            disabled={kehadiran === "Tidak Hadir"}
            required={kehadiran === "Hadir"}
          />
          <p className="rsvp__hint" id="rsvp-guests-help">
            Termasuk diri Anda.
          </p>
        </div>

        <button
          className="rsvp__submit"
          type="submit"
          disabled={status === "sending" || status === "previewed"}
        >
          {status === "sending" ? "Mencatat…" : "Kirim Konfirmasi"}
        </button>
        <p className="rsvp__note">
          Formulir ini masih berupa pratinjau. Jawaban belum dikirim kepada penyelenggara.
        </p>
        <p className="rsvp__feedback" aria-live="polite">
          {status === "previewed" &&
            "Jawaban tercatat untuk pratinjau ini saja; belum tersimpan di server."}
          {status === "error" && "Jawaban belum dapat dicatat. Silakan coba lagi."}
          {status === "invalid" && "Periksa kembali nama dan pilihan kehadiran Anda."}
        </p>
      </form>
    </section>
  );
}
