import { useEffect, useRef, useState } from "react";

// Quiet-by-default retro music player.
// EDIT: drop your music file at  public/web_music.mp3
// Audio path is GitHub-Pages-safe via import.meta.env.BASE_URL.
export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.18); // ~18% default
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  function startAudio() {
    const el = audioRef.current;
    if (!el) return;
    el.volume = volume;
    el.muted = muted;
    el.play().then(() => setStarted(true)).catch(() => setStarted(false));
  }

  function toggleMute() {
    setMuted((m) => !m);
  }

  function changeVolume(e) {
    setVolume(Number(e.target.value));
  }

  const src = `${import.meta.env.BASE_URL}web_music.mp3`;

  return (
    <div className="music">
      <audio ref={audioRef} src={src} loop preload="none" />
      <span className="tiny">
        <span className={`status-dot ${started ? "" : "idle"}`} />
        {started ? "Audio online" : "Audio idle"}
      </span>

      {!started && (
        <button type="button" onClick={startAudio} aria-label="Start background audio">
          Start Audio
        </button>
      )}
      <button type="button" onClick={toggleMute} aria-pressed={muted}>
        {muted ? "Unmute" : "Mute"}
      </button>

      <label className="vol">
        <span className="tiny">Vol</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={changeVolume}
          aria-label="Volume"
        />
      </label>
    </div>
  );
}
