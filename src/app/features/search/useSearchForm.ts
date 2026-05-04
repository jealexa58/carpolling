import { useState } from 'react';

export function useSearchForm() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [filter, setFilter] = useState('todos');

  function handleSearch() {
    if (query.trim()) setSearched(true);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSearch();
  }

  return { query, setQuery, searched, filter, setFilter, handleSearch, handleKeyDown };
}
