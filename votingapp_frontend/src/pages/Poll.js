import React, { useEffect, useState } from 'react';
import { getPollBooths, createPollBooth, castVote, checkBackendHealth } from '../utility/api';

function Poll() {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [backendConnected, setBackendConnected] = useState(true);
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  const [txStatus, setTxStatus] = useState('');
  const [voterId, setVoterId] = useState('');

  const loadPolls = async () => {
    try {
      setLoading(true);
      const data = await getPollBooths();
      if (data && data.pollBooths) {
        const list = data.pollBooths.map(p => ({
          id: Number(p.pollId),
          name: p.pollName
        }));
        setPolls(list);
      }
    } catch (e) {
      console.error('Failed to load polls:', e);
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
        loadPolls();
      }
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const createPoll = async (e) => {
    e.preventDefault();
    try {
      setTxStatus('Creating poll...');
      const result = await createPollBooth(name, id);
      setTxStatus(`Poll created! TX: ${result.txHash?.slice(0, 10)}...`);
      setName('');
      setId('');
      setTimeout(() => setTxStatus(''), 5000);
      loadPolls();
    } catch (e) {
      setTxStatus(`Failed: ${e.message}`);
      setTimeout(() => setTxStatus(''), 5000);
    }
  };

  const vote = async (pollId) => {
    if (!voterId) {
      setTxStatus('Please enter a voter/candidate ID first');
      setTimeout(() => setTxStatus(''), 3000);
      return;
    }
    try {
      setTxStatus('Voting...');
      const result = await castVote(voterId, pollId);
      setTxStatus(`Vote recorded! TX: ${result.txHash?.slice(0, 10)}...`);
      setTimeout(() => setTxStatus(''), 5000);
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
          if (connected) loadPolls();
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
      <h2 style={{ marginTop: 0 }}>Manage Polls</h2>

      <div style={{
        background: 'linear-gradient(180deg, rgba(30,41,59,0.6), rgba(15,23,42,0.9))',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16
      }}>
        <h3 style={{ marginTop: 0, marginBottom: 12 }}>Create New Poll</h3>
        <form onSubmit={createPoll} style={{
          display: 'grid',
          gridTemplateColumns: '1fr 200px 140px',
          gap: 12,
          alignItems: 'center'
        }}>
          <input
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder="Poll name"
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
            placeholder="Poll ID"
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
          }}>Create</button>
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

      <div style={{
        background: 'linear-gradient(180deg, rgba(30,41,59,0.6), rgba(15,23,42,0.9))',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16
      }}>
        <h3 style={{ marginTop: 0, marginBottom: 12 }}>Voter ID for Voting</h3>
        <input
          value={voterId}
          onChange={(e)=>setVoterId(e.target.value)}
          type="number"
          placeholder="Enter voter/candidate ID"
          style={{
            padding: '0.65rem 0.75rem',
            borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'rgba(2,6,23,0.6)',
            color: '#fff',
            width: '100%',
            maxWidth: 300
          }}
        />
        <p style={{ fontSize: '0.875rem', opacity: 0.7, marginTop: 8 }}>Enter the voter/candidate ID before voting</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {loading ? (
          <div>Loading...</div>
        ) : polls.length === 0 ? (
          <div style={{ opacity: 0.8 }}>No polls yet. Create one above.</div>
        ) : (
          polls.map((p) => (
            <div key={p.id} style={{
              background: 'linear-gradient(180deg, rgba(30,41,59,0.6), rgba(15,23,42,0.9))',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 16,
              padding: '1rem',
              color: '#e5e7eb'
            }}>
              <div style={{ fontWeight: 800, marginBottom: 6 }}>{p.name}</div>
              <div style={{ opacity: 0.75, marginBottom: 10 }}>ID: {p.id}</div>
              <button
                onClick={()=>vote(p.id)}
                disabled={!voterId}
                style={{
                  padding: '0.5rem 0.75rem',
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: voterId ? 'rgba(34,197,94,0.15)' : 'rgba(100,100,100,0.15)',
                  color: voterId ? '#bbf7d0' : '#888',
                  fontWeight: 700,
                  cursor: voterId ? 'pointer' : 'not-allowed',
                  opacity: voterId ? 1 : 0.5
                }}
              >
                Vote
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Poll;
