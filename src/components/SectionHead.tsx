import Scramble from "./Scramble";

interface SectionHeadProps {
  num: string;
  title: string;
  note: string;
}

export default function SectionHead({ num, title, note }: SectionHeadProps) {
  return (
    <div className="mb-12 grid grid-cols-1 gap-2 border-t-2 border-ink pt-5 md:mb-16 md:grid-cols-[7rem_1fr_auto] md:items-end md:gap-6">
      <span className="font-mono text-sm tracking-[0.14em]">({num})</span>
      <h2 className="font-display text-4xl font-extrabold uppercase leading-none tracking-tight md:text-5xl">
        <Scramble text={title} />
      </h2>
      <span className="font-mono text-xs uppercase tracking-[0.12em] opacity-60 md:text-right">
        {note}
      </span>
    </div>
  );
}