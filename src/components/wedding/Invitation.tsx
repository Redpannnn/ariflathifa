"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Volume2, VolumeX } from "lucide-react";
import { ASSET } from "@/lib/config";
import CoverSlide from "./CoverSlide";
import VideoHero from "./VideoHero";
import ImageSlide from "./ImageSlide";
import BrideGroomSlide from "./BrideGroomSlide";
import GiftGallerySlide from "./GiftGallerySlide";
import RsvpSlide from "./RsvpSlide";

export default function Invitation() {
  const searchParams = useSearchParams();
  const code = (searchParams.get("to") ?? "").trim();

  const [opened, setOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [resolvedName, setResolvedName] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const literalName = code
    ? decodeURIComponent(code).replace(/\+/g, " ")
    : "Tamu Undangan";
  const guestName = resolvedName ?? literalName;

  // Siapkan instance Audio begitu komponen dimuat
  useEffect(() => {
    const audio = new Audio(ASSET.music);
    audio.loop = true;
    audio.preload = "auto";
    audioRef.current = audio;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onError = () => {
      console.error("Gagal memuat file audio:", ASSET.music);
      setIsPlaying(false);
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, []);

  useEffect(() => {
    if (!code) return;
    let alive = true;
    fetch(`/api/guests/lookup?code=${encodeURIComponent(code.toLowerCase())}`)
      .then((r) => r.json())
      .then((data: { name?: string | null }) => {
        if (alive) setResolvedName(data?.name ?? literalName);
      })
      .catch(() => {
        if (alive) setResolvedName(literalName);
      });
    return () => {
      alive = false;
    };
  }, [code, literalName]);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  // Trigger utama: langsung play saat tombol BUKA diklik (masuk Slide 2)
  const handleOpen = () => {
    setOpened(true);
    window.scrollTo(0, 0);

    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch((err) => {
        console.warn("Autoplay tertahan browser:", err);
      });
    }
  };

  // Backup: jika user menyentuh/scroll layar di Slide 2 tapi audio belum jalan
  useEffect(() => {
    if (!opened || isPlaying) return;

    const unlockAudio = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().catch(() => {});
      }
    };

    window.addEventListener("touchstart", unlockAudio, { once: true });
    window.addEventListener("click", unlockAudio, { once: true });

    return () => {
      window.removeEventListener("touchstart", unlockAudio);
      window.removeEventListener("click", unlockAudio);
    };
  }, [opened, isPlaying]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
  };

  return (
    <div className="min-h-svh w-full bg-[#e8edf1]">
      {!opened && <CoverSlide guestName={guestName} onOpen={handleOpen} />}

      {opened && (
        <main className="relative mx-auto w-full max-w-[480px] shadow-[0_0_50px_rgba(0,0,0,0.12)]">
          {/* Slide 2 — video pembuka */}
          <VideoHero srcs={ASSET.hero} label="Video pembuka undangan" />

          {/* Slide 3 — video slide 3 */}
          <VideoHero srcs={ASSET.slide3} label="We Found Love — QS. Ar-Rum: 21" />

          {/* Slide 4 — Bride & Groom + Countdown */}
          <BrideGroomSlide />

          {/* Gift & Gallery */}
          <GiftGallerySlide />

          {/* RSVP */}
          <RsvpSlide guestName={guestName} />

          {/* Penutup */}
          <ImageSlide srcs={ASSET.slide10} alt="Penutup — terima kasih Arif & Lathifa" />

          {/* Tombol melayang Play/Pause musik di pojok kanan bawah */}
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? "Matikan musik" : "Putar musik"}
            className="fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/75 bg-[#46617a]/90 text-white shadow-lg backdrop-blur-md transition hover:bg-[#4c542a] active:scale-95"
          >
            {isPlaying ? (
              <Volume2 className="h-5 w-5 animate-pulse" aria-hidden />
            ) : (
              <VolumeX className="h-5 w-5" aria-hidden />
            )}
          </button>
        </main>
      )}
    </div>
  );
}
