import { ArrowUpRight, Share, EllipsisVertical } from "lucide-react";
import Header from "../header";
import Footer from "../footer";
import { appUrl, pageMeta } from "../site";

export const metadata = pageMeta(
  "/install",
  "Install LiftIt on iPhone or Android | LiftIt",
  "Add the LiftIt workout tracker to your home screen with Safari on iPhone or Chrome on Android. You can also train directly in your browser.",
);
export default function Install() {
  return (
    <>
      <Header />
      <main className="wrap block-pad tools">
        <p className="eyebrow">Mobile app</p>
        <h1>Install LiftIt</h1>
        <p className="intro">
          Open <strong className="text-white">app.liftit.fit</strong> on your
          phone first. Add that page to your home screen so the LiftIt icon
          takes you straight to your workout.
        </p>
        <a className="button mt-7" href={appUrl} target="_blank" rel="noopener">
          Open LiftIt in a new tab <ArrowUpRight size={18} />
        </a>
        <div className="install-grid">
          <article>
            <Share className="accent mb-5" />
            <h2>iPhone and iPad</h2>
            <ol className="steps">
              <li>Open the app link above in Safari.</li>
              <li>
                Tap Share. If you see a More button, open it to find Share.
              </li>
              <li>
                Choose <strong>Add to Home Screen</strong>. If offered, turn on
                Open as Web App.
              </li>
              <li>Tap Add, then open LiftIt from your home screen.</li>
            </ol>
            <a href="https://support.apple.com/guide/iphone/turn-a-website-into-an-app-iph42ab2f3a7/ios">
              Apple’s instructions ↗
            </a>
          </article>
          <article>
            <EllipsisVertical className="accent mb-5" />
            <h2>Android</h2>
            <ol className="steps">
              <li>Open the app link in Chrome.</li>
              <li>Tap the three dots beside the address bar.</li>
              <li>
                Tap <strong>Install app</strong>. You may find it under Add to
                Home screen or Install and create shortcut.
              </li>
              <li>
                Confirm Install. Open LiftIt from your app list or home screen.
              </li>
            </ol>
            <a href="https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid">
              Chrome’s instructions ↗
            </a>
          </article>
        </div>
        <h2>Can’t see the install option?</h2>
        <p className="intro">
          If the link opened inside another app, copy app.liftit.fit into Safari
          or Chrome. You can start a workout there even if installation is
          unavailable.
        </p>
      </main>
      <Footer />
    </>
  );
}
