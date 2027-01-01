import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { appUrl, origin, pageMeta, Schema } from "../../site";
import Header from "../../header";
import Footer from "../../footer";
import { tools } from "../catalog";
import Calculator from "../calculator";
import Cards from "../cards";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return tools.map(({ slug }) => ({ slug }));
}
async function getTool({ params }: Props) {
  const { slug } = await params;
  return tools.find((t) => t.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const tool = await getTool(props);
  return pageMeta(
    "/tools/" + tool.slug,
    tool.title + " (kg & lb) | LiftIt",
    tool.description + " Free to use in kg or lb, no sign-in needed.",
  );
}

export default async function Tool(props: Props) {
  const tool = await getTool(props);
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
              {
                "@type": "ListItem",
                position: 3,
                name: tool.title,
                item: origin + "/tools/" + tool.slug,
              },
            ],
          },
        ]}
      />
      <Header />
      <main className="wrap block-pad tools">
        <nav
          aria-label="Breadcrumb"
          className="flex gap-2 items-center text-sm text-zinc-400 mb-6"
        >
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          <Link href="/tools">Free tools</Link>
        </nav>
        <h1>{tool.title}</h1>
        <p className="intro">{tool.description}</p>
        <div className="tool-content">
          <div>
            <Calculator key={tool.slug} slug={tool.slug} />
            <a href={appUrl} className="button mt-6">
              {tool.action}
              <ArrowRight size={18} />
            </a>
          </div>
          <article>
            <h2>How it works</h2>
            <p>{tool.method}</p>
            <h3>Example</h3>
            <p>{tool.example}</p>
            <h3>{tool.question}</h3>
            <p>{tool.answer}</p>
          </article>
        </div>
        <h2>More free tools</h2>
        <Cards except={tool.slug} />
      </main>
      <Footer />
    </>
  );
}
