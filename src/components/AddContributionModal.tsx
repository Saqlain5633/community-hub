import React, { useState } from 'react';
import type { ExtendedMember } from './CommunityDashboard';

interface AddContributionModalProps {
  isOpen: boolean;
  members: ExtendedMember[];
  onClose: () => void;
  onAddContribution: (userId: string, amount: number) => void;
  
}

export function AddContributionModal({
  isOpen,
  members,
  onClose,
  onAddContribution,
  
}: AddContributionModalProps) {
  const [selectedUserId, setSelectedUserId] = useState(members[0]?.id || '');
  const [amount, setAmount] = useState<number | ''>('');
 

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

     if (!amount || amount <= 0 || !selectedUserId) {
    return('Please select a valid member / Enter a valid contribution amount.');

  }

    onAddContribution(selectedUserId, Number(amount));
    setAmount('');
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
        <h2 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.25rem' }}>
          Record Member Contribution
        </h2>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', fontWeight: 'bold' }}>
              Select Member *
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
              Amount ($) *
            </label>
            <input
              type="number"
              min="1"
              required
              placeholder="e.g. 100"
              value={amount}
              onChange={(e) => setAmount(e.target.value ? Number(e.target.value) : '')}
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
              style={{ padding: '10px 16px', borderRadius: '4px', border: 'none', backgroundColor: '#28a745', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Add Contribution
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}