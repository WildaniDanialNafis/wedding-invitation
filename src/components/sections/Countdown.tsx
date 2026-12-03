"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/data/wedding";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function getTimeRemaining(targetDate: number): TimeRemaining {
  const difference = targetDate - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }

  const secondsTotal = Math.floor(difference / 1000);

  return {
    days: Math.floor(secondsTotal / 86400),
    hours: Math.floor((secondsTotal % 86400) / 3600),
    minutes: Math.floor((secondsTotal % 3600) / 60),
    seconds: secondsTotal % 60,
    completed: false,
  };
}

const TARGET_TIMESTAMP = new Date(wedding.tanggalAcara).getTime();

export default function Countdown() {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    let intervalId: number | undefined;

    function startCountdown() {
      const updateCountdown = () => {
        const nextValue = getTimeRemaining(TARGET_TIMESTAMP);
        setRemaining(nextValue);

        if (nextValue.completed && intervalId !== undefined) {
          window.clearInterval(intervalId);
          intervalId = undefined;
        }

        return nextValue;
      };

      if (!updateCountdown().completed) {
        intervalId = window.setInterval(updateCountdown, 1000);
      }
    }

    const invitationContent = document.getElementById("undangan-content");
    if (invitationContent && !invitationContent.hidden) {
      startCountdown();
    } else {
      window.addEventListener("wedding:open", startCountdown, { once: true });
    }

    return () => {
      window.removeEventListener("wedding:open", startCountdown);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="countdown" id="countdown" aria-labelledby="countdown-title">
      <h2 className="countdown__title" id="countdown-title">
        Menuju Hari Pernikahan
      </h2>
      <time
        className="countdown__timer"
        dateTime={wedding.tanggalAcara}
        aria-label={
          remaining?.completed
            ? "Acara telah berlangsung"
            : "Hitung mundur menuju acara pernikahan"
        }
      >
        {remaining?.completed ? (
          <span className="countdown__completed">Acara telah berlangsung.</span>
        ) : (
          <>
            <span className="countdown__unit">
              <span className="countdown__value">{remaining?.days ?? "—"}</span>
              <span className="countdown__label">Hari</span>
            </span>
            <span className="countdown__unit">
              <span className="countdown__value">{remaining?.hours ?? "—"}</span>
              <span className="countdown__label">Jam</span>
            </span>
            <span className="countdown__unit">
              <span className="countdown__value">{remaining?.minutes ?? "—"}</span>
              <span className="countdown__label">Menit</span>
            </span>
            <span className="countdown__unit">
              <span className="countdown__value">{remaining?.seconds ?? "—"}</span>
              <span className="countdown__label">Detik</span>
            </span>
          </>
        )}
      </time>
    </section>
  );
}
