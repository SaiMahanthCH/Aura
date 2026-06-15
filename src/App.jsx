export default function App() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'linear-gradient(135deg, #07111f, #132a43)', color: '#eff6ff', fontFamily: 'Inter, Arial, sans-serif' }}>
      <section style={{ width: 'min(92vw, 720px)', padding: '32px', borderRadius: '24px', background: 'rgba(8, 15, 27, 0.75)', border: '1px solid rgba(148, 163, 184, 0.18)', boxShadow: '0 18px 48px rgba(15, 23, 42, 0.45)' }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.35em', fontSize: '0.82rem', color: '#93c5fd' }}>Newton AI</p>
        <h1 style={{ margin: '12px 0 10px', fontSize: 'clamp(2rem, 6vw, 3.4rem)', lineHeight: 1.05 }}>The app is now running.</h1>
        <p style={{ margin: 0, color: '#dbeafe', fontSize: '1.02rem', lineHeight: 1.6 }}>This minimal Vite + React setup was created in the current workspace so the project can start immediately.</p>
      </section>
    </main>
  );
}
