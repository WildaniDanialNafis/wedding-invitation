"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { wedding } from "@/data/wedding";
import { getGuestName } from "@/lib/getGuestName";

function CoverContent() {
  const searchParams = useSearchParams();
  const [opened, setOpened] = useState(false);
  const guestName = getGuestName(searchParams.get("to"));
  const { pria, wanita } = wedding.couple;

  function openInvitation() {
    if (opened) return;

    const invitationContent = document.getElementById("undangan-content");
    if (invitationContent) invitationContent.hidden = false;

    setOpened(true);
    window.dispatchEvent(new Event("wedding:open"));

    window.requestAnimationFrame(() => {
      document.getElementById("salam")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  return (
    <header className="cover" id="beranda" aria-labelledby="cover-title">
      <p className="cover__eyebrow">The Wedding of</p>
      <h1 className="cover__title" id="cover-title">
        {pria.namaPanggilan} &amp; {wanita.namaPanggilan}
      </h1>
      <time className="cover__date" dateTime={wedding.tanggalAcara}>
        {new Intl.DateTimeFormat("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "Asia/Jakarta",
        }).format(new Date(wedding.tanggalAcara))}
      </time>
      <p className="cover__recipient">Kepada Yth.</p>
      <p className="cover__guest-name">{guestName}</p>
      <button
        className="cover__open-button"
        type="button"
        onClick={openInvitation}
        disabled={opened}
      >
        {opened ? "Undangan Dibuka" : "Buka Undangan"}
      </button>
    </header>
  );
}

function CoverFallback() {
  const { pria, wanita } = wedding.couple;

  return (
    <header className="cover" id="beranda" aria-labelledby="cover-title">
      <p className="cover__eyebrow">The Wedding of</p>
      <h1 className="cover__title" id="cover-title">
        {pria.namaPanggilan} &amp; {wanita.namaPanggilan}
      </h1>
      <p className="cover__recipient">Memuat undangan...</p>
    </header>
  );
}

export default function Cover() {
  return (
    <Suspense fallback={<CoverFallback />}>
      <CoverContent />
    </Suspense>
  );
}
