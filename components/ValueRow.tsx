import { valuePoints } from "@/lib/data/services";

export default function ValueRow() {
  return (
    <div className="grid gap-6 rounded-2xl bg-brand-ink px-6 py-10 text-white md:grid-cols-3">
      {valuePoints.map((point) => (
        <div key={point} className="text-center text-lg font-bold leading-snug md:text-xl">
          {point}
        </div>
      ))}
    </div>
  );
}
