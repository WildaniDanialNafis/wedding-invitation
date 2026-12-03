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
  const coupleNames = `${wedding.couple.pria.namaPanggilan} dan ${wedding.couple.wanita.namaPanggilan}`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!nama.trim() || !pesan.trim()) {
      setStatus("Nama dan ucapan tidak boleh kosong.");
      return;
    }

    const newMessage: GuestMessage = {
      id: globalThis.crypto?.randomUUID?.() ?? `ucapan-${Date.now()}`,
      nama: nama.trim(),
      pesan: pesan.trim(),
      createdAt: new Date().toISOString(),
    };

    setMessages((currentMessages) => [newMessage, ...currentMessages]);
    setNama("");
    setPesan("");
    setStatus("Ucapan ditambahkan untuk pratinjau ini. Belum tersimpan secara permanen.");
  }

  return (
    <section className="ucapan" id="ucapan" aria-labelledby="ucapan-title">
      <h2 className="ucapan__title" id="ucapan-title">
        Sampaikan Doa
      </h2>
      <p className="ucapan__intro">Tinggalkan ucapan dan doa untuk {coupleNames}.</p>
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
            maxLength={100}
            value={nama}
            onChange={(event) => {
              setNama(event.target.value);
              setStatus("");
            }}
            required
          />
        </div>
        <div className="ucapan__field">
          <label className="ucapan__label" htmlFor="ucapan-message">
            Ucapan dan doa
          </label>
          <textarea
            className="ucapan__textarea"
            id="ucapan-message"
            name="pesan"
            rows={4}
            maxLength={MAX_MESSAGE_LENGTH}
            aria-describedby="ucapan-counter"
            value={pesan}
            onChange={(event) => {
              setPesan(event.target.value);
              setStatus("");
            }}
            required
          />
          <p className="ucapan__counter" id="ucapan-counter">
            {pesan.length} dari {MAX_MESSAGE_LENGTH} karakter
          </p>
        </div>
        <button className="ucapan__submit" type="submit">
          Tambahkan Ucapan
        </button>
        <p className="ucapan__note">
          Ucapan pada versi ini hanya tampil selama halaman terbuka dan belum dikirim ke server.
        </p>
        <p className="ucapan__feedback" aria-live="polite">{status}</p>
      </form>

      {messages.length > 0 ? (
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
      ) : (
        <p className="ucapan__empty">Belum ada ucapan. Jadilah yang pertama menyampaikan doa.</p>
      )}
    </section>
  );
}
