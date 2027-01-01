"use client";

import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { useState } from "react";
import ExerciseMedia from "./media";
import type guides from "./guides.json";

type Summary = Omit<(typeof guides)[number], "steps" | "tip">;

export default function Library({ items }: { items: Summary[] }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");
  const words = query.toLowerCase().trim().split(/\s+/);
  const visible = items.filter((item) => {
    const text = [
      item.name,
      item.group,
      item.primary,
      ...item.secondary,
      item.equipment,
    ]
      .join(" ")
      .toLowerCase()
      .replaceAll("-", "");
    return (
      (group === "All" || item.group === group) &&
      words.every((word) => text.includes(word.replaceAll("-", "")))
    );
  });
  return (
    <>
      <div className="library-controls">
        <label>
          <Search size={19} />
          <input
            type="search"
            aria-label="Search exercises"
            placeholder="Search exercises, muscles or equipment"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div role="group" aria-label="Muscle group">
          {["All", ...new Set(items.map((item) => item.group))].map((g) => (
            <button
              type="button"
              key={g}
              aria-pressed={g === group}
              onClick={() => setGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="text-sm text-zinc-400 mb-4">
        {visible.length} {visible.length === 1 ? "exercise" : "exercises"}
      </p>
      {visible.length === 0 && (
        <button
          type="button"
          className="button"
          onClick={() => {
            setGroup("All");
            setQuery("");
          }}
        >
          Clear filters
        </button>
      )}
      <div className="movement-grid">
        {visible.map((item) => (
          <Link href={"/exercises/" + item.slug} key={item.id} prefetch={false}>
            <ExerciseMedia id={item.id} name={item.name} thumbnail />
            <div>
              <small>{item.group}</small>
              <strong>{item.name}</strong>
              <span>{item.equipment}</span>
            </div>
            <ArrowUpRight size={17} />
          </Link>
        ))}
      </div>
    </>
  );
}
