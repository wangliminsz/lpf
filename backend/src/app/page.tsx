export default function Home() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        gap: 12,
        padding: 32,
        background: '#f8fafc',
        color: '#1e293b',
        fontFamily: 'Plus Jakarta Sans, Segoe UI, sans-serif',
      }}
    >
      <div style={{ maxWidth: 520, textAlign: 'center' }}>
        <p style={{ fontSize: 12, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#2563eb' }}>
          Meridian CMS
        </p>
        <h1 style={{ fontSize: 30, margin: '8px 0 12px', letterSpacing: '-0.03em' }}>
          Content API is running
        </h1>
        <p style={{ lineHeight: 1.6, color: '#475569', margin: 0 }}>
          Landing content: <code>/api/globals/landing</code> · Demo requests: <code>/api/leads</code>
        </p>
        <p style={{ marginTop: 20 }}>
          <a
            href="/admin"
            style={{
              display: 'inline-block',
              padding: '10px 20px',
              borderRadius: 999,
              background: '#2563eb',
              color: '#fff',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Open admin
          </a>
        </p>
      </div>
    </main>
  )
}
