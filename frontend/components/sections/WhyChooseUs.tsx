import { Clock3, Handshake, MapPin, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    icon: MapPin,
    title: "Prime Locations",
    description: "Strategically located in the most desirable neighborhoods.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description: "Top-quality materials and world-class construction.",
  },
  {
    icon: Clock3,
    title: "Timely Delivery",
    description: "We value your time and deliver on our promises.",
  },
  {
    icon: Handshake,
    title: "Trusted by Thousands",
    description: "Built on trust. Chosen by thousands of happy families.",
  },
];

/* Vertical icon + text list beside the About copy on Home */
export default function WhyChooseUs() {
  return (
    <ul
      aria-label="Why choose High Vision Infra"
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-gold-deep/30 lg:pl-8"
    >
      {FEATURES.map((feature) => {
        const Icon = feature.icon;

        return (
          <li key={feature.title} className="flex gap-4">
            <Icon
              className="mt-0.5 h-6 w-6 shrink-0 text-gold-deep"
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <div>
              <h3 className="font-sans text-sm font-semibold text-obsidian">
                {feature.title}
              </h3>

              <p className="mt-1 text-xs leading-5 text-obsidian/60">
                {feature.description}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
