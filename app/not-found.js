import ArrowLink from '@/components/ui/ArrowLink';

export const metadata = {
  title: 'Page not found',
  description: 'The page you were looking for has moved or no longer exists.',
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <section className="not-found section-shell">
      <p className="eyebrow">
        <span className="eyebrow-dot" /> ERROR 404 / OFF THE MAP
      </p>
      <h1 className="page-title">
        Wrong turn.
        <br />
        <em>Right direction.</em>
      </h1>
      <p className="page-lede">The page you were looking for has moved or doesn&apos;t exist. Let&apos;s get you moving again.</p>
      <div className="not-found-actions">
        <ArrowLink href="/" variant="dark" direction="right">
          Back to home
        </ArrowLink>
        <ArrowLink href="/work/" variant="outline">
          See the work
        </ArrowLink>
        <ArrowLink href="/contact/" variant="text">
          Start a project
        </ArrowLink>
      </div>
      <div className="not-found-art" aria-hidden="true">
        4<span>✳</span>4
      </div>
    </section>
  );
}
