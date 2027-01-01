import type { Metadata } from "next";

export const origin = "https://www.liftit.fit";
export const appUrl = "https://app.liftit.fit";

export function pageMeta(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = origin + path;
  const images = [
    {
      url: origin + "/share.png",
      width: 1200,
      height: 630,
      alt: "LiftIt workout tracker",
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "LiftIt",
      locale: "en_GB",
      url,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function Schema({ items }: { items: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": items };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
