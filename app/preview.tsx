"use client";

import Image from "next/image";
import { useState } from "react";
import { ChartNoAxesCombined, Target, Users } from "lucide-react";

const screens = [
  {
    title: "Log each set",
    icon: ChartNoAxesCombined,
    file: "bench-press",
    alt: "Bench press sets with weight, reps and last session volume",
    label: "Bench press",
    value: "+540 kg",
    note: "vs last session volume",
  },
  {
    title: "See weekly progress",
    icon: Target,
    file: "weekly",
    alt: "Weekly workouts, targets and most frequent exercises",
    label: "This week",
    value: "12,329 kg",
    note: "across two workouts",
  },
  {
    title: "Find a workout",
    icon: Users,
    file: "plans",
    alt: "Community push, pull and strength workouts",
    label: "Push day",
    value: "5 exercises",
    note: "ready to start",
  },
];

export default function Preview() {
  const [current, setCurrent] = useState(0);
  const screen = screens[current];
  return (
    <div className="preview">
      <div className="phone">
        <Image
          priority={current === 0}
          src={`/images/${screen.file}.png`}
          width={1080}
          height={2400}
          alt={screen.alt}
        />
      </div>
      <div className="stat" aria-live="polite">
        <span>
          <screen.icon size={19} className="accent" />
          {screen.label}
        </span>
        <strong>{screen.value}</strong>
        <small>{screen.note}</small>
      </div>
      <div className="dots" role="group" aria-label="App screenshots">
        {screens.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-pressed={index === current}
            aria-label={title}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
}
