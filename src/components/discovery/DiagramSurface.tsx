/** Paint servers are scoped to one SVG so comparisons never share mutable definitions. */
export function DiagramSurface({
  id,
  tint,
  editorial = false,
}: {
  id: string;
  tint: string;
  editorial?: boolean;
}) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-surface`} x2="0.8" y2="1">
          <stop stopColor={editorial ? "#fbf4df" : "#ffffff"} />
          <stop offset="1" stopColor={editorial ? "#ebe3d1" : tint} />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x2="0.25" y2="1">
          <stop stopColor={editorial ? "#fbf4df" : "#ffffff"} />
          <stop offset="0.48" stopColor={editorial ? "#aabdb3" : "#e6edf4"} />
          <stop offset="1" stopColor={editorial ? "#6c8a7c" : "#afbdcf"} />
        </linearGradient>
        <radialGradient id={`${id}-gold`} cx="0.35" cy="0.28" r="0.8">
          <stop stopColor={editorial ? "#efd4a0" : "#fff4ba"} />
          <stop offset="1" stopColor={editorial ? "#b98149" : "#edb43d"} />
        </radialGradient>
        <linearGradient id={`${id}-water`} x2="0" y2="1">
          <stop stopColor={editorial ? "#c5dacf" : "#dcf4ff"} />
          <stop offset="1" stopColor={editorial ? "#73a0a5" : "#9acbe8"} />
        </linearGradient>
        <linearGradient id={`${id}-leaf`} x2="0.5" y2="1">
          <stop stopColor={editorial ? "#c1ce97" : "#eff9d8"} />
          <stop offset="1" stopColor={editorial ? "#78946a" : "#b9dfb1"} />
        </linearGradient>
        <linearGradient id={`${id}-cloud`} x2="0" y2="1">
          <stop stopColor={editorial ? "#fbf4df" : "#ffffff"} />
          <stop offset="1" stopColor={editorial ? "#9fb4b1" : "#dce8f3"} />
        </linearGradient>
        <linearGradient id={`${id}-dough`} x2="0.2" y2="1">
          <stop stopColor={editorial ? "#f2d19b" : "#fff4d7"} />
          <stop offset="1" stopColor={editorial ? "#a97650" : "#e3c49a"} />
        </linearGradient>
        {editorial && (
          <>
            <linearGradient id={`${id}-clay`} x2=".43" y2="1">
              <stop stopColor="#e2bc8a" />
              <stop offset=".54" stopColor="#ba936c" />
              <stop offset="1" stopColor="#866d53" />
            </linearGradient>
            <linearGradient id={`${id}-stone`} x2=".24" y2="1">
              <stop stopColor="#c7cab0" />
              <stop offset=".55" stopColor="#a2ad96" />
              <stop offset="1" stopColor="#677f74" />
            </linearGradient>
            <linearGradient id={`${id}-ivory`} x2="0" y2="1">
              <stop stopColor="#faf3d9" />
              <stop offset="1" stopColor="#c8af82" />
            </linearGradient>
          </>
        )}
      </defs>
      <rect x="1" y="1" width="358" height="208" rx="20" fill={`url(#${id}-surface)`} />
      <rect
        x="1"
        y="1"
        width="358"
        height="208"
        rx="20"
        fill="none"
        stroke={editorial ? "#a49a81" : "#dce4ee"}
      />
      {editorial && <path d="M20 32h320" stroke="#aba187" strokeWidth=".62" />}
    </>
  );
}
