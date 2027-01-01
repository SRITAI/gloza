/**
 * Blender 5.3 rendered 3D KANPUR NAGAR Hero Animation (PC & Mobile).
 * Pure #FFFFFF seamless white studio blend, zero cropped edges, glossy solar cells,
 * extruded yellow map pin & bold KANPUR NAGAR text, articulated 3D crew actively
 * scrubbing foaming white suds across the panels.
 */
export function KanpurHeroIllustration() {
  return (
    <div className="w-full overflow-hidden border-b border-[#EFEFED] bg-white">
      {/* Desktop / Tablet Landscape 3D Loop */}
      <div className="hidden w-full justify-center bg-white md:flex">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/media/hero-kanpur-pc-poster.png"
          aria-label="Kanpur Nagar — 3D Glowza solar cleaning crew scrubbing rooftop panels"
          className="block h-auto max-h-[480px] w-full max-w-[1440px] object-contain"
        >
          <source src="/media/hero-kanpur-pc.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Mobile Portrait 3D Loop */}
      <div className="bg-white md:hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/media/hero-kanpur-mobile-poster.png"
          aria-label="Kanpur Nagar — 3D Glowza solar cleaning crew scrubbing rooftop panels"
          className="block h-auto w-full object-contain"
        >
          <source src="/media/hero-kanpur-mobile.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
