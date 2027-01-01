/** Hand-drawn SVG scene per project — terminal/editorial style, no external images. */
export function ProjectArt({ slug }: { slug: string }) {
  const gold = "#c9a227";
  const teal = "#2dd4bf";
  const dim = "rgba(200,200,200,0.35)";
  const common = {
    fill: "none",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const scenes: Record<string, JSX.Element> = {
    "autonomous-support-desk": (
      <g {...common}>
        <rect x="30" y="34" width="150" height="92" rx="8" stroke={dim} />
        <circle cx="46" cy="48" r="3" fill="#f87171" stroke="none" />
        <circle cx="58" cy="48" r="3" fill={gold} stroke="none" />
        <circle cx="70" cy="48" r="3" fill={teal} stroke="none" />
        <path d="M46 68h70M46 82h96M46 96h54" stroke={dim} strokeWidth="4" />
        <circle cx="196" cy="62" r="22" stroke={gold} strokeWidth="2" />
        <path d="M186 62l7 7 14-14" stroke={teal} strokeWidth="3" />
        <path d="M180 104h52M180 116h36" stroke={dim} strokeWidth="4" />
        <path d="M150 80h24" stroke={gold} strokeDasharray="3 4" />
      </g>
    ),
    mailmate: (
      <g {...common}>
        <rect x="42" y="44" width="140" height="84" rx="8" stroke={dim} />
        <path d="M42 58l70 44 70-44" stroke={gold} strokeWidth="2" />
        <circle cx="206" cy="52" r="18" stroke={teal} strokeWidth="2" />
        <path d="M198 52l6 6 11-11" stroke={teal} strokeWidth="3" />
        <path d="M66 146h92" stroke={dim} strokeWidth="4" />
        <path d="M182 96l34-24M196 112l30-8" stroke={gold} strokeDasharray="3 4" />
      </g>
    ),
    kavachcall: (
      <g {...common}>
        <path d="M112 30l44 16v34c0 30-19 50-44 62-25-12-44-32-44-62V46z" stroke={gold} strokeWidth="2" />
        <path d="M94 86c10-14 26-14 36 0M86 70c16-22 36-22 52 0" stroke={teal} strokeWidth="2.5" />
        <circle cx="112" cy="96" r="5" fill={teal} stroke="none" />
        <path d="M182 58h44M182 76h32M182 94h40" stroke={dim} strokeWidth="4" />
        <path d="M40 150h144" stroke={dim} strokeWidth="3" />
      </g>
    ),
    "sahayak-voice-desk": (
      <g {...common}>
        <rect x="92" y="30" width="40" height="72" rx="20" stroke={gold} strokeWidth="2" />
        <path d="M76 78a36 36 0 0 0 72 0M112 114v22M88 140h48" stroke={teal} strokeWidth="2.5" />
        <path d="M40 66v28M56 56v48M168 56v48M184 66v28" stroke={dim} strokeWidth="4" />
        <path d="M200 78h28M200 94h20" stroke={dim} strokeWidth="4" />
      </g>
    ),
    pitchpack: (
      <g {...common}>
        <rect x="36" y="38" width="96" height="104" rx="6" stroke={dim} />
        <path d="M50 60h68M50 76h50M50 92h60" stroke={dim} strokeWidth="4" />
        <rect x="50" y="108" width="34" height="16" rx="3" fill={gold} stroke="none" opacity="0.85" />
        <rect x="118" y="58" width="96" height="104" rx="6" stroke={gold} strokeWidth="2" />
        <path d="M132 80h68M132 96h44M132 112h58" stroke={teal} strokeWidth="4" />
        <path d="M132 140l14-16 12 10 18-22" stroke={gold} strokeWidth="2.5" />
      </g>
    ),
    "khata-scan": (
      <g {...common}>
        <rect x="62" y="28" width="100" height="118" rx="8" stroke={dim} />
        <path d="M78 54h68M78 72h68M78 90h44" stroke={dim} strokeWidth="4" />
        <path d="M78 116h30" stroke={gold} strokeWidth="5" />
        <path d="M48 44V32h14M176 32h14v12M190 132v12h-14M62 144H48v-12" stroke={teal} strokeWidth="3" />
        <path d="M48 88h142" stroke={gold} strokeWidth="2" strokeDasharray="5 4" />
      </g>
    ),
    "liftcoach-ai": (
      <g {...common}>
        <path d="M36 88h26M62 66v44M80 52v72M98 66v44M124 88h26M150 66v44M168 52v72M186 66v44M212 88h20" stroke={gold} strokeWidth="6" />
        <path d="M40 140c34-18 60 8 92-8s58-20 92-6" stroke={teal} strokeWidth="2.5" />
        <circle cx="132" cy="132" r="4" fill={teal} stroke="none" />
      </g>
    ),
    claimcheck: (
      <g {...common}>
        <circle cx="66" cy="62" r="24" stroke={dim} strokeWidth="2" />
        <circle cx="132" cy="46" r="24" stroke={gold} strokeWidth="2" />
        <circle cx="196" cy="66" r="24" stroke={teal} strokeWidth="2" />
        <path d="M56 62l7 7 13-13M122 46l7 7 13-13M186 66l7 7 13-13" strokeWidth="2.5" stroke={gold} />
        <path d="M84 78l34 34M178 86l-30 26M132 70v42" stroke={dim} strokeDasharray="3 4" />
        <rect x="92" y="112" width="80" height="34" rx="6" stroke={dim} />
        <path d="M104 129h56" stroke={teal} strokeWidth="4" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 260 170" aria-hidden="true" className="absolute inset-0 m-auto h-full w-full max-w-[300px] opacity-90">
      {scenes[slug] ?? scenes.claimcheck}
    </svg>
  );
}
