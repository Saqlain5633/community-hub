import React, { useState } from 'react';
import type { Community, CommunityFormData } from '../types/index';

interface CommunityFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCommunity: (community: Community) => void;
}

export function CommunityFormModal({ isOpen, onClose, onAddCommunity }: CommunityFormModalProps) {
  const [formData, setFormData] = useState<CommunityFormData>({
    name: '',
    description: '',
    category: 'Bereavement Assistance',
    creatorID: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const newCommunity: Community = {
      id: Date.now().toString(),
      name: formData.name,
      description: formData.description,
      category: formData.category,
      creatorID: formData.creatorID || 'Anonymous',
      createdAt: new Date().toISOString(),
    };

    onAddCommunity(newCommunity);
    setFormData({ name: '', description: '', category: 'Bereavement Assistance', creatorID: '' });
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
          maxWidth: '500px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '20px',
          boxSizing: 'border-box',
        }}
      >
        <h2 style={{ marginTop: 0, marginBottom: '16px', fontSize: '1.25rem' }}>Create Community</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', fontWeight: 'bold' }}>
              Community Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', fontWeight: 'bold' }}>
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            >
              <option value="Bereavement Assistance">Bereavement Assistance</option>
              <option value="Emergency Relief">Emergency Relief</option>
              <option value="General Mutual Aid">General Mutual Aid</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', fontWeight: 'bold' }}>
              Description
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '4px', fontWeight: 'bold' }}>
              Creator Name
            </label>
            <input
              type="text"
              value={formData.creatorID}
              onChange={(e) => setFormData({ ...formData, creatorID: e.target.value })}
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
              style={{ padding: '10px 16px', borderRadius: '4px', border: 'none', backgroundColor: '#007bff', color: '#fff', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Save Community
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}