"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { count } from "../metrics";
import type { Slug } from "./catalog";
import { oneRepMax, plates, sizes, volume, type Unit } from "./calculations";

type Row = { weight: string; reps: string; sets: string };
const empty: Row = { weight: "", reps: "", sets: "1" };
const format = (n: number) =>
  n.toLocaleString("en-GB", { maximumFractionDigits: 2 });

export default function Calculator({ slug }: { slug: Slug }) {
  const loading = slug === "plate-calculator";
  const summing = slug === "workout-volume-calculator";
  const [unit, setUnit] = useState<Unit>("kg");
  const [bar, setBar] = useState("20");
  const [rows, setRows] = useState<Row[]>([
    { weight: loading ? "100" : "80", reps: summing ? "8" : "10", sets: "3" },
  ]);
  const [submitted, setSubmitted] = useState(false);

  function update(index: number, field: keyof Row, value: string) {
    setRows(
      rows.map((row, i) => (i === index ? { ...row, [field]: value } : row)),
    );
    setSubmitted(false);
  }
  function changeUnit(next: Unit) {
    if (next === unit) return;
    const factor = next === "kg" ? 0.45359237 : 1 / 0.45359237;
    setRows(
      rows.map((row) => ({
        ...row,
        weight: row.weight
          ? String(Number((Number(row.weight) * factor).toFixed(2)))
          : "",
      })),
    );
    setBar(next === "kg" ? "20" : "45");
    setUnit(next);
    setSubmitted(false);
  }

  const groups = rows.map((row) => ({
    weight: Number(row.weight),
    reps: Number(row.reps),
    sets: Number(row.sets),
  }));
  const first = groups[0];
  const load = loading ? plates(first.weight, Number(bar), unit) : null;
  const result = loading
    ? load?.total
    : summing
      ? volume(groups)
      : oneRepMax(first.weight, first.reps);
  const label = loading
    ? "Loaded weight"
    : summing
      ? "Total workout volume"
      : "Estimated one rep max";

  return (
    <form
      className="calc"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (result != null) count("calculator_completed");
      }}
    >
      <div className="flex justify-between items-center">
        <strong>Weight unit</strong>
        <div className="units">
          {(["kg", "lb"] as const).map((u) => (
            <button
              key={u}
              type="button"
              aria-pressed={unit === u}
              onClick={() => changeUnit(u)}
            >
              {u}
            </button>
          ))}
        </div>
      </div>
      {rows.map((row, index) => (
        <fieldset key={index} className="flex gap-3 items-end mt-5">
          <legend className="sr-only">Group {index + 1}</legend>
          <label>
            {loading ? "Target" : "Weight"} ({unit})
            <input
              type="number"
              inputMode="decimal"
              required
              min="0.01"
              step="0.01"
              max="5000"
              value={row.weight}
              onChange={(e) => update(index, "weight", e.target.value)}
            />
          </label>
          {loading ? (
            <label>
              Bar ({unit})
              <input
                type="number"
                inputMode="decimal"
                required
                min="0.01"
                max="5000"
                step="0.01"
                value={bar}
                onChange={(e) => {
                  setBar(e.target.value);
                  setSubmitted(false);
                }}
              />
            </label>
          ) : (
            <label>
              Reps
              <input
                type="number"
                inputMode="numeric"
                required
                min="1"
                max={summing ? 999 : 30}
                value={row.reps}
                onChange={(e) => update(index, "reps", e.target.value)}
              />
            </label>
          )}
          {summing && (
            <label>
              Sets
              <input
                type="number"
                inputMode="numeric"
                required
                min="1"
                max="999"
                value={row.sets}
                onChange={(e) => update(index, "sets", e.target.value)}
              />
            </label>
          )}
          {rows.length > 1 && (
            <button
              className="h-12 cursor-pointer px-1"
              type="button"
              aria-label={`Remove group ${index + 1}`}
              onClick={() => {
                setRows(rows.filter((_, i) => i !== index));
                setSubmitted(false);
              }}
            >
              <Trash2 size={18} />
            </button>
          )}
        </fieldset>
      ))}
      {summing && (
        <button
          type="button"
          className="flex items-center gap-2 mt-4 cursor-pointer"
          onClick={() => {
            setRows([...rows, empty]);
            setSubmitted(false);
          }}
        >
          <Plus size={16} />
          Add row
        </button>
      )}
      {loading && (
        <p className="mt-3 text-sm text-zinc-400">
          Available plates in {unit}: {sizes[unit].join(", ")}. Changing units
          resets the bar to {unit === "kg" ? "45 lb" : "20 kg"}.
        </p>
      )}
      <button type="submit" className="button w-full mt-6">
        Calculate
      </button>
      <output aria-live="polite">
        {submitted &&
          (result == null ? (
            "Enter a target at least as heavy as the bar."
          ) : (
            <>
              {label}
              <strong>
                {format(result)} {unit}
              </strong>
              {load && (
                <>
                  {load.total !== first.weight && (
                    <p>
                      Exact target unavailable. Showing the closest lower load.
                    </p>
                  )}
                  <p>
                    {load.side.length
                      ? "Each side: " +
                        load.side
                          .map(([size, n]) => n + " × " + size + " " + unit)
                          .join(" + ")
                      : "Empty bar. No plates needed."}
                  </p>
                </>
              )}
            </>
          ))}
      </output>
    </form>
  );
}
