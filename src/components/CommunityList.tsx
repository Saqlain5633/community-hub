import React from 'react';
import { mockCommunity } from '../data/mockData';

export const CommunityList: React.FC = () => {
    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <h1>Community Hubs</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
                <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '16px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
                    {mockCommunity.map((community) => (
                        <div key={community.id} style={{
                            border: '1px solid #ddd',
                            borderRadius: '8px',
                            padding: '16px',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                            backgroundColor: '#fff',
                        }}>
                            <h2 style={{ marginTop: 0, fontSize: '1.25rem', color: '#1a1a1a' }}>
                                {community.name}
                            </h2>
                            <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: '1.4' }}>
                                {community.description}
                            </p>
                            <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '12px' }}>
                                Created on: {community.createdAt}
                            </div>

                        </div>


                    ))}
                </div>
            </div>
        </div>
    )
}