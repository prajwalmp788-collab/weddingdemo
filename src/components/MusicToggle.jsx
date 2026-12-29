import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

/**
 * Floating ambient music controller with animated soundwave bars,
 * play/pause toggle, and mute/unmute control.
 */
export function MusicToggle({ isPlaying, isMuted, onTogglePlay, onToggleMute, title }) {
  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full border border-[#b58724]/55 bg-[#143123]/94 px-2 py-1.5 text-[#faf4e6] shadow-[0_14px_30px_-10px_rgba(15,37,27,0.6)] sm:bottom-6 sm:right-6"
      role="region"
      aria-label="Background music controls"
    >
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? `Pause • ${title}` : `Play • ${title}`}
        className="flex h-9 items-center gap-2 rounded-full pl-2.5 pr-3 font-ui text-[10px] font-medium uppercase tracking-[0.18em] text-[#faf4e6] transition-colors hover:bg-[#1f4834]"
      >
        {isPlaying ? (
          <Pause className="h-3.5 w-3.5 text-[#dfbe6c]" />
        ) : (
          <Play className="h-3.5 w-3.5 text-[#dfbe6c]" />
        )}

        {/* Graceful animated wave bars */}
        <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
          {[0, 0.22, 0.44].map((delay, i) => (
            <span
              key={i}
              className={`block w-[2px] rounded-full bg-[#dfbe6c] transition-all ${
                isPlaying && !isMuted ? 'h-full animate-music-bar' : 'h-1.5 opacity-60'
              }`}
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </span>

        <span className="hidden sm:inline">{isPlaying ? 'Music' : 'Play'}</span>
      </button>

      <span className="h-5 w-[1px] bg-[#dfbe6c]/25" aria-hidden="true" />

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
        title={isMuted ? 'Unmute' : 'Mute'}
        className="flex h-9 w-9 items-center justify-center rounded-full text-[#dfbe6c] transition-colors hover:bg-[#1f4834]"
      >
        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
