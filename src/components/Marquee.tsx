import { MARQUEE_ITEMS } from "../data/portofolio";

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div
      className="group mt-16 overflow-hidden border-y-2 border-ink py-3.5 md:mt-24"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {items.map((item, i) => (
          <span
            key={i}
            className="whitespace-nowrap px-5 font-mono text-xs uppercase tracking-[0.2em]"
          >
            {item} <span className="opacity-40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}