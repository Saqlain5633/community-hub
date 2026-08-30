import React from 'react';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function SearchBar({ searchQuery, onSearchChange }: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search communities by name..."
      value={searchQuery}
      onChange={(e) => onSearchChange(e.target.value)}
      style={{
        width: '100%',
        padding: '12px 16px',
        borderRadius: '6px',
        border: '1px solid #ccc',
        fontSize: '1rem',
        boxSizing: 'border-box',
        outline: 'none',
      }}
    />
  );
}