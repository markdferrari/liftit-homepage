import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Header from "../header";
import Footer from "../footer";
import { appUrl, pageMeta } from "../site";

export const metadata = pageMeta(
  "/progressive-overload-tracker",
  "Free Progressive Overload Tracker | LiftIt",
  "Compare reps, weight and volume with your previous session. See how LiftIt tracks progressive overload while you lift, with a worked bench press example.",
);
export default function Overload() {
  return (
    <>
      <Header />
      <main className="wrap block-pad tools">
        <div className="overload">
          <div>
            <p className="eyebrow">Free workout log</p>
            <h1>Progressive overload tracker</h1>
            <p className="intro">
              Progressive overload means asking a little more of your muscles
              over time. LiftIt shows your previous session as you train, so you
              can spot an extra rep even when the weight stays the same.
            </p>
            <a href={appUrl} className="button mt-7">
              Track your lifts free <ArrowRight size={18} />
            </a>
            <article>
              <h2>What does one extra rep look like?</h2>
              <p>
                Take the{" "}
                <Link href="/exercises/barbell-bench-press">
                  barbell bench press
                </Link>
                . Keep the load at 75 kg and add a rep to the final set.
              </p>
              <div className="session-pair">
                <div>
                  Last session<strong>8 + 8 + 7 reps</strong>1,725 kg lifted
                </div>
                <div>
                  This session<strong>8 + 8 + 8 reps</strong>1,800 kg lifted
                </div>
              </div>
              <p>
                That’s 75 kg more total volume. Compare similar sessions with
                the same range of motion, rest and technique to give the numbers
                context.
              </p>
              <Link href="/tools/workout-volume-calculator">
                Calculate your own workout volume →
              </Link>
            </article>
          </div>
          <Image
            src="/images/bench-press.png"
            width={1080}
            height={2400}
            priority
            alt="LiftIt shows previous and current bench press volume above the set log"
          />
        </div>
        <h2>From your first set to your next session</h2>
        <ol className="steps">
          <li>
            Choose a movement from the{" "}
            <Link href="/exercises">exercise library</Link> and open LiftIt to
            log it.
          </li>
          <li>
            Record the weight and reps for each set. Finish the workout to save
            your baseline.
          </li>
          <li>
            Repeat the same exercise in a later workout. Compare your sets and
            total volume with the previous session.
          </li>
        </ol>
        <Link href="/install" className="button outline-btn">
          Install LiftIt on your phone
        </Link>
      </main>
      <Footer />
    </>
  );
}
