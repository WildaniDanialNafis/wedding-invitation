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

export default function Countdown() {
  const targetDate = new Date(wedding.tanggalAcara);
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    const targetTimestamp = targetDate.getTime();

    const updateCountdown = () => {
      setRemaining(getTimeRemaining(targetTimestamp));
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(intervalId);
  }, [targetDate.getTime()]);

  return (
    <section className="countdown" id="countdown" aria-labelledby="countdown-title">
      <h2 className="countdown__title" id="countdown-title">
        Menuju Hari Bahagia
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
