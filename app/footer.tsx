import Link from "next/link";
import { appUrl } from "./site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-4 py-9 text-sm">
        <Link href="/" className="font-bold text-white">
          LiftIt.fit
        </Link>
        <Link href="/tools">Free tools</Link>
        <a href={appUrl}>Open app</a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <a href="mailto:support@liftit.fit">support@liftit.fit</a>
        <details className="text-xs">
          <summary className="cursor-pointer">Photo credits</summary>
          <p>
            Photos by{" "}
            <a href="https://unsplash.com/@heidierickson">Heidi Erickson</a>,{" "}
            <a href="https://unsplash.com/@tfritos">Victor Freitas</a> and{" "}
            <a href="https://unsplash.com/@tfritos">Luis Reyes</a> on Unsplash.
          </p>
        </details>
        <span className="ml-auto">© {new Date().getFullYear()} LiftIt.fit</span>
      </div>
    </footer>
  );
}
