import React, { useEffect, useState } from 'react';
import { getAllCandidates, addCandidate, checkBackendHealth } from '../utility/api';

function Candidates() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [backendConnected, setBackendConnected] = useState(true);
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  const [txStatus, setTxStatus] = useState('');

  const loadCandidates = async () => {
    try {
      setLoading(true);
      const data = await getAllCandidates();
      if (data && data.candidates) {
        const list = data.candidates.map(c => ({
          id: Number(c.id),
          name: c.name
        }));
        setCandidates(list);
      }
    } catch (e) {
      console.error('Failed to load candidates:', e);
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
        loadCandidates();
      }
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    try {
      setTxStatus('Adding candidate...');
      const result = await addCandidate(name, id);
      setTxStatus(`Candidate added! TX: ${result.txHash?.slice(0, 10)}...`);
      setName('');
      setId('');
      setTimeout(() => setTxStatus(''), 5000);
      loadCandidates();
    } catch (e) {
      setTxStatus(`Failed: ${e.message}`);
      setTimeout(() => setTxStatus(''), 5000);
    }
  };

  if (!backendConnected) {
    return (
      <div style={{ padding: '2rem', maxWidth: 1100, margin: '0 auto', color: '#e5e7eb', textAlign: 'center' }}>
        <h2 style={{ marginTop: 0, color: '#ef4444' }}>Backend Not Connected</h2>
        <p style={{ opacity: 0.8 }}>Please make sure your backend server is running on port 5000</p>
        <button onClick={async () => {
          const connected = await checkBackendHealth();
          setBackendConnected(connected);
          if (connected) loadCandidates();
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
      <h2 style={{ marginTop: 0 }}>Manage Candidates</h2>

      <div style={{
        background: 'linear-gradient(180deg, rgba(30,41,59,0.6), rgba(15,23,42,0.9))',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16
      }}>
        <h3 style={{ marginTop: 0, marginBottom: 12 }}>Add New Candidate</h3>
        <form onSubmit={handleAddCandidate} style={{
          display: 'grid',
          gridTemplateColumns: '1fr 200px 140px',
          gap: 12,
          alignItems: 'center'
        }}>
          <input
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder="Candidate name"
            required
            style={{
              padding: '0.65rem 0.75rem',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(2,6,23,0.6)',
              color: '#fff'
            }}
          />
          <input
            value={id}
            onChange={(e)=>setId(e.target.value)}
            type="number"
            placeholder="Candidate ID"
            required
            style={{
              padding: '0.65rem 0.75rem',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(2,6,23,0.6)',
              color: '#fff'
            }}
          />
          <button type="submit" style={{
            padding: '0.65rem 0.75rem',
            borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.1)',
            background: 'linear-gradient(135deg, #0ea5e9, #22d3ee)',
            color: '#fff',
            fontWeight: 800,
            cursor: 'pointer'
          }}>Add</button>
        </form>
      </div>

      {txStatus && (
        <div style={{
          marginBottom: 12,
          padding: '0.75rem',
          borderRadius: 8,
          background: txStatus.includes('Failed') ? 'rgba(239,68,68,0.15)' : 'rgba(34,197,94,0.15)',
          border: `1px solid ${txStatus.includes('Failed') ? 'rgba(239,68,68,0.3)' : 'rgba(34,197,94,0.3)'}`,
          color: txStatus.includes('Failed') ? '#fca5a5' : '#86efac'
        }}>
          {txStatus}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.8 }}>Loading candidates...</div>
        ) : candidates.length === 0 ? (
          <div style={{ opacity: 0.8 }}>No candidates yet. Add one above.</div>
        ) : (
          candidates.map((c) => (
            <div key={c.id} style={{
              background: 'linear-gradient(180deg, rgba(30,41,59,0.6), rgba(15,23,42,0.9))',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 16,
              padding: '1rem',
              color: '#e5e7eb'
            }}>
              <div style={{ fontWeight: 800, marginBottom: 6 }}>{c.name}</div>
              <div style={{ opacity: 0.75 }}>ID: {c.id}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Candidates;

