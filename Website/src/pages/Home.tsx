import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', paddingBottom: '4rem' }}>
      <div className="hero-bg-glow" />
      <div className="hero-bg-grid" />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', width: '100%' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          background: 'rgba(234,179,8,0.12)', border: '1px solid rgba(234,179,8,0.35)',
          borderRadius: '999px', padding: '0.35rem 1rem', marginBottom: '2rem',
          fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.08em',
          color: '#fbbf24', textTransform: 'uppercase',
        }}>
          Archived
        </div>
        <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1.25rem' }}>
          This project is no longer maintained.
        </h1>
        <p className="hero-sub" style={{ maxWidth: '480px', margin: '0 auto 2.5rem' }}>
          HTMLedger is no longer actively developed. The source code and releases remain available on GitHub.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://github.com/localhost-314/HTMLedger"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
          >
            View on GitHub →
          </a>
          <Link to="/main" className="btn btn-ghost btn-lg">
            Explore the site anyway
          </Link>
        </div>
      </div>
    </section>
  );
}
