import React, { useState } from 'react';
import type { Community, User, CommunityMember, UserRole } from '../types/index';
import { AddContributionModal } from './AddContributionModal';
import { AddPayoutModal } from './AddPayoutModal';

export interface ExtendedMember extends User {
  role: UserRole;
  joinedAt: string;
  totalContribution: number;
}

// ➕ NEW: Interface for tracking historical payout transactions
export interface PayoutRecord {
  id: string;
  memberName: string;
  memberEmail: string;
  amount: number;
  reason: string;
  timestamp: string;
}
export interface ContributionRecord {
  id: string;
  memberName: string;
  memberEmail: string;
  amount: number;
  timestamp: string;
}

const DUMMY_USERS: User[] = [
  { id: 'usr-1', name: 'Ali Khan', email: 'ali@example.com' },
  { id: 'usr-2', name: 'Sara Ahmed', email: 'sara@example.com' },
  { id: 'usr-3', name: 'Usman Hassan', email: 'usman@example.com' },
];

const INITIAL_MEMBERSHIPS: CommunityMember[] = [
  { userId: 'usr-1', communityId: 'all', role: 'community_admin', joinedAt: '2026-01-15', totalContribution: 500 },
  { userId: 'usr-2', communityId: 'all', role: 'member', joinedAt: '2026-02-10', totalContribution: 250 },
  { userId: 'usr-3', communityId: 'all', role: 'treasurer', joinedAt: '2026-01-01', totalContribution: 1000 },
];

const formatRoleLabel = (role: UserRole): string => {
  switch (role) {
    case 'super_admin': return 'Super Admin';
    case 'community_admin': return 'Admin';
    case 'treasurer': return 'Treasurer';
    case 'member': return 'Member';
    default: return role;
  }
};

interface CommunityDashboardProps {
  community: Community;
  onBack: () => void;
}

export function CommunityDashboard({ community, onBack }: CommunityDashboardProps) {
  const [members, setMembers] = useState<ExtendedMember[]>(() => {
    return INITIAL_MEMBERSHIPS.map((membership) => {
      const user = DUMMY_USERS.find((u) => u.id === membership.userId);
      return {
        id: membership.userId,
        name: user?.name || 'Unknown',
        email: user?.email || '',
        role: membership.role,
        joinedAt: membership.joinedAt,
        totalContribution: membership.totalContribution,
      };
    });
  });

  // ➕ NEW: State to store payout transaction records
  const [payouts, setPayouts] = useState<PayoutRecord[]>([
    {
      id: 'payout-1',
      memberName: 'Ali Khan',
      memberEmail: 'ali@example.com',
      amount: 600,
      reason: 'Bereavement assistance for immediate family',
      timestamp: '2/15/2026, 10:30:00 AM',
    },
  ]);
  const [contributions, setContributions] = useState<ContributionRecord[]>([
    {
      id: 'contribution-1',
      memberName: 'Ali Khan',
      memberEmail: 'ali@example.com',
      amount: 100,
      timestamp: '2/15/2026, 10:30:00 AM',
    },
  ]);

  const [isContributionModalOpen, setIsContributionModalOpen] = useState(false);
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);

  // Dynamic Financial Calculations
  const totalCollected = members.reduce((acc, m) => acc + m.totalContribution, 0);
  // 🔄 UPDATED: Calculate total disbursed directly from payout transaction history
  const totalDisbursed = payouts.reduce((acc, p) => acc + p.amount, 0);
  const netBalance = totalCollected - totalDisbursed;

  const handleAddContribution = (userId: string, amount: number) => {
    const contributingMember = members.find((m) => m.id === userId);
    const newContribution: ContributionRecord = {
      id: `contribution-${Date.now()}`,
      memberName: contributingMember?.name || 'Unknown',
      memberEmail: contributingMember?.email || '',
      amount,
      timestamp: new Date().toLocaleString(), // ➕ NEW: Exact formatted timestamp
    };

    setContributions((prev) => [newContribution , ...prev]);
    setMembers((prevMembers) =>
    prevMembers.map((m) =>
      m.id === userId ? { ...m, totalContribution: m.totalContribution + amount } : m
    )
  );
  };

  // 🔄 UPDATED: Record payout with requested member info and timestamp
  const handleAddPayout = (userId: string, amount: number, reason: string) => {
    const requestingMember = members.find((m) => m.id === userId);

    const newPayout: PayoutRecord = {
      id: `payout-${Date.now()}`,
      memberName: requestingMember?.name || 'Unknown',
      memberEmail: requestingMember?.email || '',
      amount,
      reason,
      timestamp: new Date().toLocaleString(), // ➕ NEW: Exact formatted timestamp
    };

    setPayouts((prev) => [newPayout, ...prev]);
  };

  return (
    <div>
      <button
        onClick={onBack}
        style={{
          marginBottom: '16px',
          padding: '8px 14px',
          cursor: 'pointer',
          borderRadius: '4px',
          border: '1px solid #ccc',
          backgroundColor: '#f8f9fa',
        }}
      >
        ← Back to Communities
      </button>

      {/* Header Banner */}
      <div
        style={{
          backgroundColor: '#007bff',
          color: '#fff',
          padding: '16px 20px',
          borderRadius: '8px',
          marginBottom: '20px',
        }}
      >
        <span
          style={{
            backgroundColor: 'rgba(255,255,255,0.2)',
            padding: '4px 8px',
            borderRadius: '4px',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
          }}
        >
          {community.category}
        </span>
        <h1 style={{ margin: '8px 0 4px 0', fontSize: '1.5rem', wordBreak: 'break-word' }}>
          {community.name}
        </h1>
        <p style={{ margin: 0, opacity: 0.9, fontSize: '0.95rem' }}>{community.description}</p>
      </div>

      {/* Financial Metric Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px',
          marginBottom: '20px',
        }}
      >
        <div style={{ backgroundColor: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <span style={{ fontSize: '0.8rem', color: '#666' }}>Total Collected</span>
          <h2 style={{ margin: '6px 0 0 0', color: '#28a745', fontSize: '1.4rem' }}>${totalCollected}</h2>
        </div>

        <div style={{ backgroundColor: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <span style={{ fontSize: '0.8rem', color: '#666' }}>Disbursed Relief</span>
          <h2 style={{ margin: '6px 0 0 0', color: '#dc3545', fontSize: '1.4rem' }}>${totalDisbursed}</h2>
        </div>

        <div style={{ backgroundColor: '#fff', padding: '16px', borderRadius: '8px', border: '1px solid #e0e0e0' }}>
          <span style={{ fontSize: '0.8rem', color: '#666' }}>Available Balance</span>
          <h2 style={{ margin: '6px 0 0 0', color: '#007bff', fontSize: '1.4rem' }}>${netBalance}</h2>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setIsContributionModalOpen(true)}
          style={{
            flex: 1,
            padding: '10px',
            backgroundColor: '#28a745',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          + Record Contribution
        </button>

        <button
          onClick={() => setIsPayoutModalOpen(true)}
          style={{
            flex: 1,
            padding: '10px',
            backgroundColor: '#dc3545',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          - Record Relief Payout
        </button>
      </div>

      {/* Members Section */}
      <div
        style={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '16px',
          backgroundColor: '#fff',
          marginBottom: '20px',
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.15rem' }}>
          Members & Contributions
        </h2>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: '480px', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e0e0e0', color: '#555', fontSize: '0.85rem' }}>
                <th style={{ padding: '8px' }}>Name / Email</th>
                <th style={{ padding: '8px' }}>Role</th>
                <th style={{ padding: '8px' }}>Joined Date</th>
                <th style={{ padding: '8px', textAlign: 'right' }}>Total Contribution</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member) => (
                <tr key={member.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px 8px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{member.name}</div>
                    <div style={{ fontSize: '0.75rem', color: '#666' }}>{member.email}</div>
                  </td>
                  <td style={{ padding: '10px 8px' }}>
                    <span
                      style={{
                        backgroundColor: member.role === 'community_admin' ? '#e2e3e5' : '#e8f4ea',
                        color: member.role === 'community_admin' ? '#383d41' : '#1e7e34',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: '500',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {formatRoleLabel(member.role)}
                    </span>
                  </td>
                  <td style={{ padding: '10px 8px', color: '#666', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>
                    {member.joinedAt}
                  </td>
                  <td style={{ padding: '10px 8px', textAlign: 'right', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    ${member.totalContribution}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ➕ NEW: Relief Payout History Table */}
      <div
        style={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '20px',
          backgroundColor: '#fff',
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.15rem', color: '#dc3545' }}>
          Disbursement & Relief History
        </h2>

        {payouts.length === 0 ? (
          <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>No payout history available yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: '550px', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e0e0e0', color: '#555', fontSize: '0.85rem' }}>
                  <th style={{ padding: '8px' }}>Requesting Member</th>
                  <th style={{ padding: '8px' }}>Reason / Purpose</th>
                  <th style={{ padding: '8px' }}>Date & Time</th>
                  <th style={{ padding: '8px', textAlign: 'right' }}>Amount Disbursed</th>
                </tr>
              </thead>
              <tbody>
                {payouts.map((payout) => (
                  <tr key={payout.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px 8px' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{payout.memberName}</div>
                      <div style={{ fontSize: '0.75rem', color: '#666' }}>{payout.memberEmail}</div>
                    </td>
                    <td style={{ padding: '10px 8px', fontSize: '0.85rem', color: '#333' }}>
                      {payout.reason}
                    </td>
                    <td style={{ padding: '10px 8px', color: '#666', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                      {payout.timestamp}
                    </td>
                    <td style={{ padding: '10px 8px', textAlign: 'right', fontWeight: 'bold', fontSize: '0.9rem', color: '#dc3545' }}>
                      -${payout.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>


      {/* contribution history */}
      <div
        style={{
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          marginBottom: '20px',
          padding: '16px',
          backgroundColor: '#fff',
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.15rem', color: '#28a745' }}>
          Contribution History
        </h2>

        {contributions.length === 0 ? (
          <p style={{ color: '#666', fontSize: '0.9rem', margin: 0 }}>No contribution history available yet.</p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: '550px', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e0e0e0', color: '#555', fontSize: '0.85rem' }}>
                  <th style={{ padding: '8px' }}>Contributing Member</th>
                  <th style={{ padding: '8px' }}>Date & Time</th>
                  <th style={{ padding: '8px', textAlign: 'right' }}>Amount Deposited:</th>
                </tr>
              </thead>
              <tbody>
                {contributions.map((contribution) => (
                  <tr key={contribution.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px 8px' }}>
                      <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{contribution.memberName}</div>
                      <div style={{ fontSize: '0.75rem', color: '#666' }}>{contribution.memberEmail}</div>
                    </td>
                    
                    <td style={{ padding: '10px 8px', color: '#666', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
                      {contribution.timestamp}
                    </td>
                    <td style={{ padding: '10px 8px', textAlign: 'right', fontWeight: 'bold', fontSize: '0.9rem', color: '#28a745' }}>
                      +${contribution.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>



      {/* Modals */}
      <AddContributionModal
        isOpen={isContributionModalOpen}
        members={members}
        onClose={() => setIsContributionModalOpen(false)}
        onAddContribution={handleAddContribution}
        
      />

      {/* 🔄 UPDATED: Passed members array into AddPayoutModal */}
      <AddPayoutModal
        isOpen={isPayoutModalOpen}
        members={members}
        onClose={() => setIsPayoutModalOpen(false)}
        onAddPayout={handleAddPayout}
        currentBalance={netBalance}
      />
    </div>
  );
}