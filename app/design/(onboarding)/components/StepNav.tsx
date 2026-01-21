"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const STEPS = [
  { id: "colors", label: "Colors", href: "/design/colors" },
  { id: "typography", label: "Typography", href: "/design/typography" },
  { id: "radius", label: "Radius", href: "/design/radius" },
  { id: "spacing", label: "Spacing", href: "/design/spacing" },
  { id: "shadows", label: "Shadows", href: "/design/shadows" },
  { id: "borders", label: "Borders", href: "/design/borders" },
  { id: "motion", label: "Motion", href: "/design/motion" },
];

export default function StepNav() {
  const pathname = usePathname();
  const currentIndex = Math.max(
    0,
    STEPS.findIndex((step) => step.href === pathname),
  );

  return (
    <div className="px-6 pb-6 pt-7">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-text-two">
          Design onboarding
        </p>
        <p className="text-sm text-text-two">
          Step {currentIndex + 1} of {STEPS.length}
        </p>
      </div>
      <nav className="mt-6">
        <ul className="flex flex-col gap-1">
          {STEPS.map((step, index) => {
            const isActive = step.href === pathname;
            return (
              <li key={step.id}>
                <Link
                  href={step.href}
                  className={
                    "group flex items-center gap-3 rounded-xl px-3 py-2 transition" +
                    (isActive
                      ? " bg-app-bg text-text-one"
                      : " text-text-two hover:bg-app-bg hover:text-text-one")
                  }
                >
                  <span
                    className={
                      "flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-semibold" +
                      (isActive
                        ? " border-ui-two bg-ui-two text-app-bg"
                        : " border-[color:var(--border-muted)] bg-card-bg text-text-two group-hover:border-ui-two")
                    }
                  >
                    {index + 1}
                  </span>
                  <span className="text-sm font-semibold">{step.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
