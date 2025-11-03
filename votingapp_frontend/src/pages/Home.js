import React from 'react';
import { Link } from 'react-router-dom';

function Card({ title, subtitle, to }) {
  return (
    <Link to={to} style={{ textDecoration: 'none' }}>
      <div style={{
        background: 'linear-gradient(180deg, rgba(30,41,59,0.6), rgba(15,23,42,0.9))',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 16,
        padding: '1.25rem',
        color: '#e5e7eb',
        transition: 'transform 150ms ease, border-color 150ms ease',
        cursor: 'pointer'
      }}
        onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.borderColor='rgba(56,189,248,0.5)';}}
        onMouseLeave={(e)=>{e.currentTarget.style.transform=''; e.currentTarget.style.borderColor='rgba(255,255,255,0.06)';}}
      >
        <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 6 }}>{title}</div>
        <div style={{ opacity: 0.75 }}>{subtitle}</div>
      </div>
    </Link>
  );
}

function Home() {
  return (
    <div style={{ padding: '2rem', maxWidth: 1100, margin: '0 auto', color: '#e5e7eb' }}>
      <section style={{
        background: 'radial-gradient(1200px 400px at 10% -20%, rgba(56,189,248,0.35), rgba(2,6,23,0))',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 20,
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <h1 style={{ fontSize: 36, margin: 0, fontWeight: 900 }}>Vote with confidence.</h1>
        <p style={{ marginTop: 10, opacity: 0.8 }}>Create polls, vote on proposals, and view results — all on-chain.</p>
        <div style={{ marginTop: 16 }}>
          <Link to="/poll">
            <button style={{
              padding: '0.75rem 1rem',
              borderRadius: 12,
              border: '1px solid rgba(255,255,255,0.1)',
              background: 'linear-gradient(135deg, #0ea5e9, #22d3ee)',
              color: '#fff',
              fontWeight: 800,
              cursor: 'pointer'
            }}>Get Started</button>
          </Link>
        </div>
      </section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        <Card title="Create & Vote" subtitle="Open a poll and cast your vote" to="/poll" />
        <Card title="Candidates" subtitle="Manage voting candidates" to="/candidates" />
        <Card title="Results" subtitle="See live tally and history" to="/results" />
      </section>
    </div>
  );
}

export default Home;
