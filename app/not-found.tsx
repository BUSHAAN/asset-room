import type { Metadata } from "next";
import Link from "next/link";
import AppHeader from "./components/AppHeader";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="min-h-screen app-atmosphere">
      <div className="max-w-600 mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <AppHeader showTagline={false} />
        <main className="mt-16 max-w-xl">
          <p className="text-sm text-primary mb-3">404</p>
          <h1 className="font-display text-4xl tracking-[-0.02em] text-ink mb-4">
            Page not found
          </h1>
          <p className="text-muted leading-relaxed mb-8">
            This URL is not part of the library. The resource may have been
            removed, or the link may be incorrect.
          </p>
          <Link href="/" className="btn-primary inline-flex">
            Back to Asset Room
          </Link>
        </main>
      </div>
    </div>
  );
}
