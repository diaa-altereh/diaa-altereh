import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found, Diaa Altereh" };

export default function NotFound() {
  return (
    <main className="lost">
      <h1>This page doesn’t exist.</h1>
      <p>The portfolio is a single page, and it’s one tap away.</p>
      {/* A plain link: the error page is served outside the app's own routes. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a className="btn btn-main" href="/">
        Go to the portfolio
      </a>
    </main>
  );
}
