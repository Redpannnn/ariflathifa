"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import {
  ASSET,
  COUNTDOWN_BOX,
  MAPS_BUTTON_LAYOUT,
  WEDDING,
  WEDDING_DATE,
} from "@/lib/config";
import SmartImage from "./SmartImage";

/**
 * Slide 4 — Bride & Groom + Countdown Hari, Jam, Menit, Detik + Tombol Maps.
 * Menggunakan @container (cqw) dan posisi % agar presisi di semua ukuran HP maupun desktop.
 */
export default function BrideGroomSlide() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const target = new Date(WEDDING_DATE).getTime();

    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <section
      className="@container relative w-full overflow-hidden"
      aria-label="Bride & Groom dan hitung mundur acara"
    >
      {/* Gambar Slide 4 */}
      <SmartImage
        srcs={ASSET.slide4}
        alt="Bride & Groom — Arif & Lathifa"
        className="block h-auto w-full object-cover"
      />

      {/* Countdown proporsional — posisi & skala diatur dari COUNTDOWN_BOX di config.ts */}
      <div
        style={{
          bottom: `${COUNTDOWN_BOX.bottomPct}%`,
          left: `${COUNTDOWN_BOX.leftPct}%`,
          width: `${COUNTDOWN_BOX.widthPct}%`,
          transform: `translateX(-50%) scale(${COUNTDOWN_BOX.scale})`,
          transformOrigin: "bottom center",
        }}
        className="absolute z-10"
      >
        <div className="grid grid-cols-4 gap-[2cqw]">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center rounded-[3.2cqw] border border-white/75 bg-white/85 py-[2.2cqw] shadow-[0_6px_20px_rgba(35,52,68,0.25)] backdrop-blur-md"
            >
              <span className="font-elegant text-[4.5cqw] font-bold leading-tight tabular-nums text-[#4c542a]">
                {String(item.value).padStart(2, "0")}
              </span>
              <span className="mt-[0.4cqw] text-[2.4cqw] font-medium text-[#46617a]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tombol Google Maps proporsional — diatur dari MAPS_BUTTON_LAYOUT di config.ts */}
      <a
        href={WEDDING.akad.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          bottom: `${MAPS_BUTTON_LAYOUT.bottomPct}%`,
          left: `${MAPS_BUTTON_LAYOUT.leftPct}%`,
          transform: `translateX(-50%) scale(${MAPS_BUTTON_LAYOUT.scale})`,
          transformOrigin: "center",
          backgroundColor: MAPS_BUTTON_LAYOUT.bgColor,
          color: MAPS_BUTTON_LAYOUT.textColor,
        }}
        className="absolute z-20 inline-flex items-center gap-[1.2cqw] whitespace-nowrap rounded-full px-[3.6cqw] py-[1.3cqw] text-[2.3cqw] font-medium shadow-[0_6px_16px_rgba(35,52,68,0.3)] transition hover:opacity-90 active:scale-95"
      >
        <MapPin className="h-[2.5cqw] w-[2.5cqw]" aria-hidden />
        {MAPS_BUTTON_LAYOUT.label}
      </a>
    </section>
  );
}
