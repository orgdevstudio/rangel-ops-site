import { driveflowLanding } from "@/config/driveflow-landing";
import { Icon } from "./icons";

export function DriveFlowTrustBar() {
  const { items } = driveflowLanding.trust;

  return (
    <section aria-label="Resumo do DriveFlow" className="border-y border-white/10 bg-navy-900 text-white">
      <ul className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-8 gap-y-6 px-6 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.title} className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-flame-400 ring-1 ring-white/10">
              <Icon name={item.icon} className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-base font-bold tracking-tight">{item.title}</p>
              <p className="mt-0.5 text-sm leading-snug text-fog">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
