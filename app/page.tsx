import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plus, History, Target, Users } from "lucide-react";
import Header from "./header";
import Footer from "./footer";
import Pricing from "./pricing";
import Preview from "./preview";
import Cards from "./tools/cards";
import { appUrl, origin, pageMeta, Schema } from "./site";

export const metadata = pageMeta(
  "/",
  "LiftIt | Free Workout Tracker & Gym Log App",
  "Track sets, reps and weights, compare every workout with your last session and build strength with LiftIt. Free workout logging, workout plans and no ads.",
);

const features = [
  {
    href: "/progressive-overload-tracker",
    action: "See how it works",
    icon: History,
    title: "Remember every set",
    text: "See your last weight and rep count as you lift. Open your workout history to compare volume across sessions.",
  },
  {
    href: "/tools/workout-volume-calculator",
    action: "Calculate volume",
    icon: Target,
    title: "Set weekly targets",
    text: "Choose how many sets to aim for each week. Check your progress before you decide what to train next.",
  },
  {
    href: "/exercises",
    action: "Explore exercises",
    icon: Users,
    title: "Start with a plan",
    text: "Pick a community workout or build your own from over 1,000 exercises with form guides.",
  },
];
const questions = [
  [
    "Is LiftIt free to use?",
    "Yes. The free plan includes unlimited workout logging, history, weekly targets, community plans and calculators. All plans are ad-free.",
  ],
  [
    "Do I need to download an app?",
    "You can open LiftIt in your phone’s browser and continue without signing in. Sign in to sync your workout data across devices.",
  ],
  [
    "How does LiftIt track progressive overload?",
    "LiftIt shows your previous session alongside the sets you log today. Compare weight, reps and total volume to see where you’ve progressed.",
  ],
  [
    "Can I use the calculators without an account?",
    "Yes. All three tools work in your browser in kilograms or pounds. Your numbers stay on your device.",
  ],
];

export default function Home() {
  return (
    <>
      <Schema
        items={[
          {
            "@type": "Organization",
            "@id": origin + "/#org",
            name: "LiftIt",
            url: origin + "/",
            logo: origin + "/icon-512x512.png",
          },
          {
            "@type": "SoftwareApplication",
            name: "LiftIt",
            url: appUrl,
            applicationCategory: "HealthApplication",
            operatingSystem: "Web",
            offers: { "@type": "Offer", price: 0, priceCurrency: "GBP" },
            publisher: { "@id": origin + "/#org" },
          },
        ]}
      />
      <Header />
      <main>
        <section className="hero">
          <Image
            src="/images/pricing-gym.webp"
            alt=""
            fill
            priority
            className="object-cover"
          />
          <div className="wrap hero-inner">
            <div className="pitch">
              <p className="eyebrow">Free workout tracker</p>
              <h1>
                Track your lifts.
                <br />
                <span className="accent">Beat your best.</span>
              </h1>
              <p className="intro">
                See what you lifted last time, right as you train. Log your
                sets, reps and weights. Compare your progress from one workout
                to the next.
              </p>
              <div className="actions">
                <a className="button" href={appUrl}>
                  Start training free <ArrowRight size={19} />
                </a>
                <Link className="button outline-btn" href="/tools">
                  Explore tools
                </Link>
              </div>
              <ul className="benefits">
                {["Unlimited logging", "No ads", "No download"].map((text) => (
                  <li key={text}>
                    <Check size={16} />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <Preview />
          </div>
        </section>
        <section className="wrap block-pad">
          <div className="section-heading">
            <h2>Free gym calculators</h2>
            <Link href="/tools">
              All tools <ArrowRight size={18} />
            </Link>
          </div>
          <Cards />
        </section>
        <section id="features" className="features">
          <div className="wrap block-pad">
            <p className="eyebrow">Inside LiftIt</p>
            <h2>Your training week at a glance</h2>
            <div className="grid md:grid-cols-3 gap-8 mt-10">
              {features.map(({ icon: Icon, title, text, href, action }) => (
                <div key={title}>
                  <Icon className="accent" size={28} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <Link
                    className="inline-flex gap-2 items-center mt-4 font-semibold"
                    href={href}
                  >
                    {action} <ArrowRight size={16} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Pricing />
        <section id="faq" className="wrap block-pad">
          <h2>Frequently asked questions</h2>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={19} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
          <a className="button mt-8" href={appUrl}>
            Start training free <ArrowRight size={18} />
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
