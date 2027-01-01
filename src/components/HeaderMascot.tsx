/**
 * Blender 5.3 rendered 3D vinyl-toy Glowza Header Mascot peeking playfully over
 * the search bar and waving his yellow/black squeegee ("Hi!") with soap bubbles & sparkles.
 * Uses VP9 alpha WebM for crisp transparent edges over the header + pure-white MP4 fallback.
 */
export function HeaderMascot({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 z-20 -translate-x-1/2 select-none ${
        compact ? '-top-[45px] w-[104px]' : '-top-[56px] w-[132px]'
      }`}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/media/header-mascot-poster.png"
        className="block h-auto w-full bg-transparent"
      >
        <source src="/media/header-mascot.webm" type="video/webm" />
        <source src="/media/header-mascot.mp4" type="video/mp4" />
      </video>
    </div>
  );
}

/** Subtle glossy blue soap bubbles flanking the search bar corners */
export function SearchBarBubbles() {
  return (
    <>
      <span
        aria-hidden="true"
        className="gz-bubble-2 pointer-events-none absolute -bottom-2 -left-2 z-10 h-4 w-4 rounded-full border-2 border-[#45A8E5] bg-[#E3F5FF]/85 shadow-sm"
      />
      <span
        aria-hidden="true"
        className="gz-bubble-1 pointer-events-none absolute -bottom-1 left-2.5 z-10 h-2.5 w-2.5 rounded-full border border-[#45A8E5] bg-[#E3F5FF]/85"
      />
      <span
        aria-hidden="true"
        className="gz-bubble-1 pointer-events-none absolute -bottom-2 -right-1.5 z-10 h-4.5 w-4.5 rounded-full border-2 border-[#45A8E5] bg-[#E3F5FF]/85 shadow-sm"
      />
    </>
  );
}
