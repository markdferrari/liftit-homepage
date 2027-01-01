import Link from "next/link";
import {
  ArrowUpRight,
  Dumbbell,
  ChartColumnIncreasing,
  Gauge,
} from "lucide-react";
import { tools, type Slug } from "./catalog";

const icons = {
  "one-rep-max-calculator": Gauge,
  "plate-calculator": Dumbbell,
  "workout-volume-calculator": ChartColumnIncreasing,
};

export default function Cards({ except }: { except?: Slug }) {
  return (
    <div className="tool-grid">
      {tools
        .filter((t) => t.slug !== except)
        .map((tool) => {
          const Icon = icons[tool.slug];
          return (
            <Link href={`/tools/${tool.slug}`} key={tool.slug}>
              <div className="flex items-center justify-between">
                <Icon className="accent" size={30} />
                <ArrowUpRight size={21} />
              </div>
              <h3>{tool.title}</h3>
              <p>{tool.description}</p>
            </Link>
          );
        })}
    </div>
  );
}
