import React, { useState } from 'react';
import type { ExtendedMember } from './CommunityDashboard';

interface AddPayoutModalProps {
  isOpen: boolean;
  members: ExtendedMember[];
  onClose: () => void;
  onAddPayout: (userId: string, amount: number, reason: string) => void;
  currentBalance: number;
}

export function AddPayoutModal({
  isOpen,
  members,
  onClose,
  onAddPayout,
  currentBalance,
}: AddPayoutModalProps) {
  const [amount, setAmount] = useState<number | ''>('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [selectedUserId, setSelectedUserId] = useState(members[0]?.id || '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!amount || amount <= 0) {
      setError('Please enter a valid payout amount.');
      return;
    }

    if (!selectedUserId) { 
      setError('Please select a requesting member.');
      return;
    }

    if (amount > currentBalance) {
      setError(`Payout amount cannot exceed available balance ($${currentBalance}).`);
      return;
    }

    
    onAddPayout(selectedUserId, Number(amount), reason);
    setAmount('');
    setReason('');
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '16px',
        zIndex: 1000,
      }}
    >
      <div
        style={{
          backgroundColor: '#fff',
          borderRadius: '8px',
          width: '100%',
          maxWidth: '400px',
          padding: '20px',
          boxSizing: 'border-box',
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.25rem', color: '#dc3545' }}>
          Record Funeral Relief Payout
        </h2>

        {error && (
          <div
            style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              padding: '8px 12px',
              borderRadius: '4px',
              marginBottom: '14px',
              fontSize: '0.85rem',
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', fontWeight: 'bold' }}>
              Payout Amount ($) *
            </label>
            <input
              type="number"
              min="1"
              required
              placeholder="e.g. 500"
              value={amount}
              onChange={(e) => setAmount(e.target.value ? Number(e.target.value) : '')}
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', fontWeight: 'bold' }}>
              Select Requesting Member *
            </label>
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            >
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.email})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', fontWeight: 'bold' }}>
              Reason / Deceased Member Details *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Bereavement support for Late Mr. John's family"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '10px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{ padding: '10px 16px', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff', cursor: 'pointer' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{ padding: '10px 16px', borderRadius: '4px', border: 'none', backgroundColor: '#dc3545', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Disburse Payout
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}