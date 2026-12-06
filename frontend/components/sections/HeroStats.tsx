import { Award, Building2, Ruler, Star, Users } from "lucide-react";

const STATS = [
  { icon: Building2, value: "15+", label: "Projects Delivered" },
  { icon: Award, value: "10+", label: "Years of Excellence" },
  { icon: Users, value: "5000+", label: "Happy Families" },
  { icon: Ruler, value: "5M+", label: "Sq. Ft. Delivered" },
  { icon: Star, value: "4.8", label: "Customer Rating" },
];

/* 5-column gold-bordered stats bar, used on Home and About */
export default function HeroStats() {
  return (
    <div className="gold-frame px-4 py-8 sm:px-8">
      <ul
        aria-label="High Vision Infra at a glance"
        className="grid grid-cols-2 gap-y-8 lg:grid-cols-5"
      >
        {STATS.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <li
              key={stat.label}
              className={`flex flex-col items-center text-center lg:border-l lg:border-gold/20 lg:first:border-l-0 ${
                index === STATS.length - 1 ? "col-span-2 lg:col-span-1" : ""
              }`}
            >
              <Icon
                className="h-8 w-8 text-gold"
                strokeWidth={1.25}
                aria-hidden="true"
              />

              <p className="mt-3 font-display text-4xl font-medium text-gold sm:text-5xl">
                {stat.value}
              </p>

              <p className="mt-1 text-sm text-white/85">{stat.label}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
