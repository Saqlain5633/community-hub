import React from 'react';
import type { Community } from '../types/index';

interface CommunityListProps {
  communities: Community[];
  onDeleteCommunity: (id: string) => void;
  onSelectCommunity: (id: string) => void;
}

export const CommunityList: React.FC<CommunityListProps> = ({
  communities,
  onDeleteCommunity,
  onSelectCommunity,
}) => {
  if (communities.length === 0) {
    return <p style={{ textAlign: 'center', color: '#666' }}>No communities found.</p>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {communities.map((item) => (
        <div
          key={item.id}
          style={{
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '16px',
            backgroundColor: '#fff',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          }}
        >
          {/* Card Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '12px',
            }}
          >
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 6px 0', fontSize: '1.15rem', wordBreak: 'break-word' }}>
                {item.name}
              </h3>
              <span
                style={{
                  display: 'inline-block',
                  backgroundColor: '#e9ecef',
                  color: '#495057',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  marginBottom: '10px',
                }}
              >
                {item.category || 'General'}
              </span>
            </div>

            <button
              onClick={() => onDeleteCommunity(item.id)}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#dc3545',
                cursor: 'pointer',
                fontSize: '0.85rem',
                padding: '4px 8px',
              }}
            >
              Delete
            </button>
          </div>

          <p style={{ margin: '0 0 16px 0', color: '#555', fontSize: '0.95rem', wordBreak: 'break-word' }}>
            {item.description}
          </p>

          {/* Card Footer - Flex wraps automatically on small mobile screens */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              fontSize: '0.8rem',
              color: '#888',
              borderTop: '1px solid #f0f0f0',
              paddingTop: '12px',
            }}
          >
            <div>
              <span>Created by: {item.creatorID || 'Anonymous'}</span> •{' '}
              <span>{new Date(item.createdAt).toLocaleDateString()}</span>
            </div>

            <button
              onClick={() => onSelectCommunity(item.id)}
              style={{
                backgroundColor: '#28a745',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                padding: '8px 14px',
                cursor: 'pointer',
                fontWeight: 'bold',
                fontSize: '0.85rem',
                width: '100%',
                maxWidth: '160px',
              }}
            >
              View Dashboard
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};