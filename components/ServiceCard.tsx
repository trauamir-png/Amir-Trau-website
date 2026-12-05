import type { Service } from "@/lib/data/services";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="h-full rounded-2xl border border-brand-ink/10 bg-white p-8">
      <span className="inline-block h-1.5 w-10 rounded-full bg-brand-green" />
      <h3 className="mt-4 text-xl font-bold">{service.title}</h3>
      <p className="mt-3 text-brand-muted leading-relaxed">{service.description}</p>
    </div>
  );
}
