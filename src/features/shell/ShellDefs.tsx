import medallionUrl from "../../assets/motif/sanding-medallion.png";

/** Shared SVG symbols for the hero corners, rendered once per page. */
export function ShellDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <symbol id="sanding-medallion" viewBox="0 0 200 200">
          <image href={medallionUrl} width="200" height="200" transform="translate(200 0) scale(-1 1)" />
        </symbol>
        <symbol id="sanding-tassel" viewBox="0 0 40 130">
          <g fill="none" stroke="currentColor" strokeLinecap="round">
            <path d="M20 0V22" strokeWidth="2" />
            <circle cx="20" cy="27" r="5.5" fill="currentColor" stroke="none" />
            <path d="M14 36h12M15 40h10" strokeWidth="1.6" />
            <path d="M20 31V38" strokeWidth="2" />
            <rect x="13" y="38" width="14" height="14" rx="3" fill="currentColor" stroke="none" />
            <path d="M13 44h14M13 48h14" stroke="#1b2352" strokeWidth=".9" opacity=".55" />
            <path d="M14 52L8 124M16 52L14 126M18 52L18 128M20 52V130M22 52L22 128M24 52L26 126M26 52L32 124" strokeWidth="1.4" />
            <path d="M11 88h18" strokeWidth="1.2" />
          </g>
        </symbol>
      </defs>
    </svg>
  );
}
