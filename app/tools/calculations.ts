export type Unit = "kg" | "lb";
export type SetGroup = { weight: number; reps: number; sets: number };

export const sizes = {
  kg: [20, 15, 10, 5, 2.5, 1.25],
  lb: [45, 35, 25, 10, 5, 2.5],
};

const weightValid = (n: number) => n > 0 && n <= 5000 && Number.isFinite(n);
const countValid = (n: number) => n > 0 && n <= 999 && Number.isInteger(n);

// Match the app's average of Epley and Brzycki for up to 30 reps.
export function oneRepMax(weight: number, reps: number) {
  if (!weightValid(weight) || !countValid(reps) || reps > 30) return null;
  if (reps === 1) return weight;
  const epley = weight * (1 + reps / 30);
  const brzycki = (weight * 36) / (37 - reps);
  return Number(((epley + brzycki) / 2).toFixed(1));
}

export function plates(weight: number, bar: number, unit: Unit) {
  if (!weightValid(weight) || !weightValid(bar) || weight < bar) return null;
  const side: [number, number][] = [];
  // Use integer hundredths to match the form's precision for fractional bars.
  const target = Math.round(weight * 100);
  let total = Math.round(bar * 100);
  for (const size of sizes[unit]) {
    const pair = 2 * size * 100;
    const count = Math.floor((target - total) / pair);
    if (count > 0) {
      side.push([size, count]);
      total += pair * count;
    }
  }
  return { total: total / 100, side };
}

export function volume(groups: SetGroup[]) {
  if (
    !groups.length ||
    groups.some(
      ({ weight, reps, sets }) =>
        !weightValid(weight) || !countValid(reps) || !countValid(sets),
    )
  )
    return null;
  return groups.reduce(
    (sum, { weight, reps, sets }) => sum + weight * reps * sets,
    0,
  );
}
