import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Header from "../../header";
import Footer from "../../footer";
import { appUrl, origin, pageMeta, Schema } from "../../site";
import guides from "../guides.json";
import ExerciseMedia from "../media";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return guides.find((guide) => guide.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await lookup(props);
  return pageMeta(
    "/exercises/" + item.slug,
    item.name + " | Form & Muscles Worked | LiftIt",
    item.name +
      " technique guide. " +
      item.steps[2] +
      " See equipment, muscles and related exercises.",
  );
}
export default async function Guide(props: Props) {
  const item = await lookup(props);
  const related = guides
    .filter(
      (x) =>
        x.id !== item.id &&
        (x.group === item.group || x.secondary.includes(item.primary)),
    )
    .sort(
      (a, b) =>
        Number(b.primary === item.primary) - Number(a.primary === item.primary),
    )
    .slice(0, 3);
  const url = origin + "/exercises/" + item.slug;
  return (
    <>
      <Schema
        items={[
          {
            "@type": "ExerciseAction",
            name: item.name,
            description: item.steps.join(" "),
            url,
            exerciseType: "Strength training",
          },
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
                name: "Exercise library",
                item: origin + "/exercises",
              },
              { "@type": "ListItem", position: 3, name: item.name, item: url },
            ],
          },
        ]}
      />
      <Header />
      <main className="wrap block-pad tools">
        <Link
          className="inline-flex gap-2 items-center text-zinc-300 mb-6"
          href="/exercises"
        >
          <ArrowLeft size={17} />
          Exercise library
        </Link>
        <h1>{item.name}</h1>
        <div className="movement-detail">
          <aside>
            <ExerciseMedia id={item.id} name={item.name} />
            <dl>
              <dt>Equipment</dt>
              <dd>{item.equipment}</dd>
              <dt>Primary muscle</dt>
              <dd>{item.primary}</dd>
              {item.secondary.length > 0 && (
                <>
                  <dt>Also works</dt>
                  <dd>{item.secondary.join(", ")}</dd>
                </>
              )}
            </dl>
          </aside>
          <article>
            <h2>How to perform the movement</h2>
            <ol className="steps">
              {item.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <h3>Form check</h3>
            <p>{item.tip}</p>
            <a href={appUrl} className="button mt-7">
              Log a workout in LiftIt <ArrowRight size={18} />
            </a>
          </article>
        </div>
        <h2>Related exercises</h2>
        <div className="movement-grid mt-6">
          {related.map((g) => (
            <Link key={g.slug} href={"/exercises/" + g.slug}>
              <ExerciseMedia id={g.id} name={g.name} thumbnail />
              <div>
                <strong>{g.name}</strong>
                <span>{g.equipment}</span>
              </div>
              <ArrowRight size={16} />
            </Link>
          ))}
        </div>
        <Link
          href="/progressive-overload-tracker"
          className="mt-8 inline-flex gap-2 items-center text-zinc-300"
        >
          Compare sets across workouts <ArrowRight size={16} />
        </Link>
      </main>
      <Footer />
    </>
  );
}
