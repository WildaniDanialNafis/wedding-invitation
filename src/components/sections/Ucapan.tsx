"use client";

import { useState, type FormEvent } from "react";
import { wedding } from "@/data/wedding";
import type { GuestMessage } from "@/types/wedding";

const MAX_MESSAGE_LENGTH = 300;

export default function Ucapan() {
  const [messages, setMessages] = useState<GuestMessage[]>(wedding.ucapanAwal);
  const [nama, setNama] = useState("");
  const [pesan, setPesan] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newMessage: GuestMessage = {
      id: globalThis.crypto?.randomUUID?.() ?? `ucapan-${Date.now()}`,
      nama: nama.trim(),
      pesan: pesan.trim(),
      createdAt: new Date().toISOString(),
    };

    setMessages((currentMessages) => [newMessage, ...currentMessages]);
    setNama("");
    setPesan("");
    setStatus("Ucapan berhasil ditambahkan.");
  }

  return (
    <section className="ucapan" id="ucapan" aria-labelledby="ucapan-title">
      <h2 className="ucapan__title" id="ucapan-title">
        Ucapan dan Doa
      </h2>
      <form className="ucapan__form" onSubmit={handleSubmit}>
        <div className="ucapan__field">
          <label className="ucapan__label" htmlFor="ucapan-name">
            Nama
          </label>
          <input
            className="ucapan__input"
            id="ucapan-name"
            name="nama"
            type="text"
            autoComplete="name"
            value={nama}
            onChange={(event) => setNama(event.target.value)}
            required
          />
        </div>
        <div className="ucapan__field">
          <label className="ucapan__label" htmlFor="ucapan-message">
            Pesan dan doa
          </label>
          <textarea
            className="ucapan__textarea"
            id="ucapan-message"
            name="pesan"
            rows={5}
            maxLength={MAX_MESSAGE_LENGTH}
            value={pesan}
            onChange={(event) => setPesan(event.target.value)}
            required
          />
          <p className="ucapan__counter" aria-live="polite">
            {pesan.length}/{MAX_MESSAGE_LENGTH} karakter
          </p>
        </div>
        <button className="ucapan__submit" type="submit">
          Kirim Ucapan
        </button>
        <p className="ucapan__feedback" aria-live="polite">
          {status}
        </p>
      </form>

      <ul className="ucapan__list" aria-label="Daftar ucapan">
        {messages.map((message) => (
          <li className="ucapan__item" key={message.id}>
            <article className="ucapan__message">
              <h3 className="ucapan__sender">{message.nama}</h3>
              <p className="ucapan__text">{message.pesan}</p>
              <time className="ucapan__date" dateTime={message.createdAt}>
                {new Intl.DateTimeFormat("id-ID", {
                  dateStyle: "medium",
                  timeStyle: "short",
                  timeZone: "Asia/Jakarta",
                }).format(new Date(message.createdAt))}
              </time>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
