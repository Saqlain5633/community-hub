import { useState, useEffect } from 'react';
import type { Community } from './types/index';
import { CommunityList } from './components/CommunityList';
import { SearchBar } from './components/SearchBar';
import { CommunityFormModal } from './components/CommunityFormModal';
import { CommunityDashboard } from './components/CommunityDashboard';

export default function App() {
  const [communities, setCommunities] = useState<Community[]>(() => {
    const saved = localStorage.getItem('community_hub_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (error) {
        console.error('Failed to parse communities from localStorage', error);
      }
    }
    return [];
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('community_hub_data', JSON.stringify(communities));
  }, [communities]);

  const handleAddCommunity = (newCommunity: Community) => {
    setCommunities((prev) => [newCommunity, ...prev]);
  };

  const handleDeleteCommunity = (id: string) => {
    setCommunities((prev) => prev.filter((item) => item.id !== id));
    if (selectedCommunityId === id) {
      setSelectedCommunityId(null);
    }
  };

  const filteredCommunities = communities.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const activeCommunity = communities.find((c) => c.id === selectedCommunityId);

  return (
    <div
      style={{
        maxWidth: '800px',
        margin: '0 auto',
        padding: '16px',
        fontFamily: 'sans-serif',
        boxSizing: 'border-box',
      }}
    >
      {activeCommunity ? (
        <CommunityDashboard
          community={activeCommunity}
          onBack={() => setSelectedCommunityId(null)}
        />
      ) : (
        <>
          {/* Main Top Header - Flex wrap ensures button wraps neatly on narrow screens */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '16px',
            }}
          >
            <h1 style={{ margin: 0, fontSize: '1.6rem' }}>Community Hub</h1>
            <button
              onClick={() => setIsModalOpen(true)}
              style={{
                padding: '10px 16px',
                backgroundColor: '#007bff',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                fontSize: '0.9rem',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
            >
              + Add Community
            </button>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          </div>

          <CommunityList
            communities={filteredCommunities}
            onDeleteCommunity={handleDeleteCommunity}
            onSelectCommunity={(id) => setSelectedCommunityId(id)}
          />

          <CommunityFormModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onAddCommunity={handleAddCommunity}
          />
        </>
      )}
    </div>
  );
}