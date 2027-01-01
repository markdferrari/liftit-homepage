export const tools = [
  {
    slug: "one-rep-max-calculator",
    title: "One rep max calculator",
    description:
      "Estimate your strongest single from a set you’ve already lifted.",
    method:
      "LiftIt averages two estimates. Epley uses weight × (1 + reps ÷ 30). Brzycki uses weight × 36 ÷ (37 − reps). For a single rep, the result is the weight you entered.",
    example: "80 kg for 10 reps gives an estimated one rep max of 106.7 kg.",
    question: "Which set should I use?",
    answer:
      "Pick a recent challenging set with consistent form. The calculator accepts 1 to 30 reps. Estimates become less reliable at higher rep counts, so use the result to compare sessions rather than as a target to attempt.",
    action: "Track your strength in LiftIt",
  },
  {
    slug: "plate-calculator",
    title: "Barbell plate calculator",
    description: "Find the plates to load on each side of your barbell.",
    method:
      "Subtract the bar weight from your target, then divide by two. LiftIt fills each side with matching plates, starting with the largest size. If the exact load is unavailable, you’ll see the closest lower load.",
    example: "For 100 kg with a 20 kg bar, load two 20 kg plates on each side.",
    question: "Does the target include the bar?",
    answer:
      "Yes. Enter the full weight you want to lift and the weight of the empty bar. The calculator assumes enough pairs of each listed size and excludes collars.",
    action: "Log your lifts in LiftIt",
  },
  {
    slug: "workout-volume-calculator",
    title: "Workout volume calculator",
    description: "Add up the total weight lifted across sets and exercises.",
    method:
      "Multiply weight by reps and sets for each row, then add the rows together. Add a row when you change exercise, weight or reps. You can also use separate rows for warm-ups and working sets.",
    example:
      "Three sets of eight at 80 kg and one set of six at 82.5 kg give a total volume of 2,415 kg.",
    question: "How do I count dumbbell exercises?",
    answer:
      "Enter the combined weight moved in one rep. For a press with two 15 kg dumbbells, enter 30 kg. For alternating curls, enter one dumbbell’s weight and count all reps across both arms.",
    action: "Track weekly volume in LiftIt",
  },
] as const;

export type Slug = (typeof tools)[number]["slug"];
