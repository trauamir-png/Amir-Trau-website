import { valuePoints } from "@/lib/data/services";

export default function ValueRow() {
  return (
    <ul className="grid md:grid-cols-3">
      {valuePoints.map((point) => (
        <li
          key={point}
          className="border-t border-white/15 py-[18px] first:border-t-0 md:border-t-0 md:border-s md:px-7 md:pt-[26px] md:pb-[30px] md:first:border-s-0 md:first:ps-0"
        >
          {point}
        </li>
      ))}
    </ul>
  );
}
