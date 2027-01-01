import Header from "../header";
import Footer from "../footer";
import { appUrl, pageMeta } from "../site";
import Library from "./library";
import guides from "./guides.json";

export const metadata = pageMeta(
  "/exercises",
  "Exercise Library | Strength Training Guides | LiftIt",
  "Find exercises by equipment or muscle group. Learn the setup, movement and technique cues for barbell, dumbbell and bodyweight exercises.",
);
export default function Exercises() {
  return (
    <>
      <Header />
      <main className="wrap block-pad tools">
        <p className="eyebrow">Strength training</p>
        <h1>Exercise library</h1>
        <p className="intro">
          Find a movement, check your form and{" "}
          <a className="underline" href={appUrl}>
            log your sets in LiftIt
          </a>
          .
        </p>
        <Library
          items={guides.map(
            ({ id, name, slug, group, primary, secondary, equipment }) => ({
              id,
              name,
              slug,
              group,
              primary,
              secondary,
              equipment,
            }),
          )}
        />
      </main>
      <Footer />
    </>
  );
}
