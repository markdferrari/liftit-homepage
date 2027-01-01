import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "../header";
import Footer from "../footer";
import { appUrl, pageMeta, origin, Schema } from "../site";
import Cards from "./cards";

export const metadata = pageMeta(
  "/tools",
  "Free Gym Calculators | LiftIt",
  "Estimate your one rep max, load a barbell and add up workout volume in kg or lb with free gym calculators. No sign-in needed.",
);

export default function Tools() {
  return (
    <>
      <Schema
        items={[
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "LiftIt",
                item: origin + "/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Tools",
                item: origin + "/tools",
              },
            ],
          },
        ]}
      />
      <Header />
      <main className="wrap block-pad tools">
        <Link className="eyebrow" href="/">
          LiftIt
        </Link>
        <h1>Free gym calculators</h1>
        <p className="intro">
          Choose a tool and enter your numbers in kg or lb. No account needed.
        </p>
        <Cards />
        <h2>Keep a record of every set</h2>
        <p className="intro">
          Log your weight and reps in LiftIt to see them again next time you
          train.
        </p>
        <a className="button mt-6" href={appUrl}>
          Start training free <ArrowRight size={18} />
        </a>
      </main>
      <Footer />
    </>
  );
}
