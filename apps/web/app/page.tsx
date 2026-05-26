import Link from 'next/link';

const pages = ['dashboard','influencers','brands','outreach','analytics','workflows','assistant','reports','settings'];

export default function HomePage() {
  return (
    <main style={{ padding: 28 }}>
      <h1>Sparki AI Influencer Agency OS</h1>
      <p>Futuristic operating system for solo influencer marketing agencies.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(140px, 1fr))', gap: 12, marginTop: 20 }}>
        {pages.map((page) => (
          <Link key={page} href={`/${page}`} style={{ border: '1px solid #2e3658', borderRadius: 12, padding: 14 }}>
            {page}
          </Link>
        ))}
      </div>
    </main>
  );
}
