"use client";
import { useEffect, useEffectEvent, useState } from "react";

/** One deliberate turn. Moving the slider takes control back immediately. */
export function GearPlayback({
  value,
  onValue,
}: {
  value: number;
  onValue: (value: number) => void;
}) {
  const [playback, setPlayback] = useState<{ frame: number; playing: boolean }>();
  // Forget a paused frame once the learner takes over, even if they later revisit its angle.
  if (playback && playback.frame !== value) setPlayback(undefined);
  const synchronized = playback?.frame === value;
  const running = synchronized && playback.playing;
  const tick = useEffectEvent(() => {
    const next = value + 1;
    setPlayback(next === 100 ? undefined : { frame: next, playing: true });
    onValue(next);
  });
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => tick(), 40);
    return () => window.clearInterval(timer);
  }, [running]);
  function play() {
    if (running) {
      setPlayback({ frame: value, playing: false });
      return;
    }
    const start = synchronized ? value : 0;
    setPlayback({ frame: start, playing: true });
    onValue(start);
  }
  return (
    <button type="button" className="discovery-option" onClick={play}>
      {running ? "Pause" : synchronized ? "Reprendre" : "Animer un tour"}
    </button>
  );
}
