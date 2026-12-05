import { valuePoints } from "@/lib/data/services";

export default function ValueRow() {
  return (
    <div className="grid border-y border-white/10 text-white md:grid-cols-3">
      {valuePoints.map((point) => (
        <div
          key={point}
          className="flex items-center gap-4 border-t border-white/10 py-6 text-lg font-bold leading-snug first:border-t-0 md:border-t-0 md:border-s md:px-8 md:py-10 md:text-xl md:first:border-s-0 md:first:ps-0 md:last:pe-0"
        >
          <span aria-hidden className="h-10 w-1 shrink-0 rounded-full bg-brand-lime" />
          {point}
        </div>
      ))}
    </div>
  );
}
