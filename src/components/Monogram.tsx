import monogramUrl from "../assets/monogram/monogram.png";

/** Decorative monogram artwork; callers set its size with width classes. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <img
      src={monogramUrl}
      alt=""
      aria-hidden="true"
      width={1000}
      height={1000}
      className={`mx-auto block h-auto ${className}`}
    />
  );
}
