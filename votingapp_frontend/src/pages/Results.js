import React, { useEffect, useState } from 'react';
import { getPollBooths, checkBackendHealth } from '../utility/api';
import { getContract } from '../utility/contract';

function Results() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [backendConnected, setBackendConnected] = useState(true);

  const load = async () => {
    try {
      setLoading(true);
      // Get polls from backend API
      const data = await getPollBooths();
      if (!data || !data.pollBooths) {
        setItems([]);
        return;
      }

      // Get vote counts from contract (backend doesn't have this endpoint yet)
      const contract = await getContract();
      if (typeof contract === 'string') {
        // If no MetaMask, show polls without vote counts
        const polls = data.pollBooths.map(p => ({
          id: Number(p.pollId),
          name: p.pollName,
          votes: 0
        }));
        setItems(polls);
        return;
      }

      // Enrich with vote counts from contract
      const enriched = await Promise.all(
        data.pollBooths.map(async (p) => {
          try {
            const count = await contract.voteCount_Particular(Number(p.pollId));
            return {
              id: Number(p.pollId),
              name: p.pollName,
              votes: Number(count)
            };
          } catch (e) {
            return {
              id: Number(p.pollId),
              name: p.pollName,
              votes: 0
            };
          }
        })
      );
      setItems(enriched);
    } catch (e) {
      console.error('Failed to load results:', e);
      setBackendConnected(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      const isConnected = await checkBackendHealth();
      setBackendConnected(isConnected);
      if (isConnected) {
        load();
      }
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!backendConnected) {
    return (
      <div style={{ padding: '2rem', maxWidth: 1100, margin: '0 auto', color: '#e5e7eb', textAlign: 'center' }}>
        <h2 style={{ marginTop: 0, color: '#ef4444' }}>Backend Not Connected</h2>
        <p style={{ opacity: 0.8 }}>Please make sure your backend server is running on port 5000</p>
        <button onClick={async () => {
          const connected = await checkBackendHealth();
          setBackendConnected(connected);
          if (connected) load();
        }} style={{
          padding: '0.75rem 1.5rem',
          borderRadius: 10,
          border: '1px solid rgba(255,255,255,0.1)',
          background: 'linear-gradient(135deg, #0ea5e9, #22d3ee)',
          color: '#fff',
          fontWeight: 800,
          cursor: 'pointer',
          marginTop: '1rem'
        }}>Retry Connection</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 1100, margin: '0 auto', color: '#e5e7eb' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ marginTop: 0 }}>Voting Results</h2>
        <button onClick={load} style={{
          padding: '0.5rem 1rem',
          borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(30,41,59,0.6)',
          color: '#fff',
          cursor: 'pointer',
          fontWeight: 600
        }}>Refresh</button>
      </div>
      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.8 }}>Loading results...</div>
      ) : items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.8 }}>No results to show yet. Create polls and cast votes to see results here.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
          {items.map((it) => (
            <div key={it.id} style={{
              background: 'linear-gradient(180deg, rgba(30,41,59,0.6), rgba(15,23,42,0.9))',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 16,
              padding: '1rem',
              color: '#e5e7eb'
            }}>
              <div style={{ fontWeight: 800, marginBottom: 6 }}>{it.name}</div>
              <div style={{ opacity: 0.75, marginBottom: 10 }}>ID: {it.id}</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: '#38bdf8' }}>{it.votes}</div>
              <div style={{ opacity: 0.75 }}>total votes</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Results;
