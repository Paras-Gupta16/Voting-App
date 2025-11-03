import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const [account, setAccount] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (!window.ethereum) return;
    window.ethereum.request({ method: 'eth_accounts' }).then((accounts) => {
      if (accounts && accounts.length > 0) setAccount(accounts[0]);
    });
    const handler = (accounts) => setAccount(accounts[0] || '');
    window.ethereum?.on?.('accountsChanged', handler);
    return () => window.ethereum?.removeListener?.('accountsChanged', handler);
  }, []);

  const connect = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask');
      return;
    }
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    setAccount(accounts[0]);
  };

  const ActiveLink = ({ to, label }) => (
    <Link
      to={to}
      style={{
        color: location.pathname === to ? '#0ea5e9' : '#e5e7eb',
        textDecoration: 'none',
        marginRight: '1.25rem',
        fontWeight: 600
      }}
    >
      {label}
    </Link>
  );

  return (
    <nav style={{
      background: 'rgba(10, 14, 24, 0.8)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)'
    }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        padding: '0.75rem 1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #0ea5e9, #22d3ee)'
          }} />
          <span style={{ color: '#fff', fontWeight: 800, marginLeft: 12, letterSpacing: 0.5 }}>Voting DApp</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <ActiveLink to="/" label="Home" />
          <ActiveLink to="/poll" label="Poll" />
          <ActiveLink to="/candidates" label="Candidates" />
          <ActiveLink to="/results" label="Results" />
          <button
            onClick={connect}
            style={{
              marginLeft: 12,
              padding: '0.5rem 0.9rem',
              borderRadius: 10,
              border: '1px solid rgba(255,255,255,0.1)',
              background: account ? 'rgba(34,197,94,0.15)' : 'linear-gradient(135deg, #0ea5e9, #22d3ee)',
              color: '#fff',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            {account ? `${account.slice(0, 6)}...${account.slice(-4)}` : 'Connect Wallet'}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
