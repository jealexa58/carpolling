import { EmptyState } from '../../features/search/components/EmptyState';
import { FilterBar } from '../../features/search/components/FilterBar';
import { RideCard } from '../../features/search/components/RideCard';
import { SearchBar } from '../../features/search/components/SearchBar';
import { MOCK_RIDES, SEARCH_FILTERS } from '../../features/search/search.data';
import { useSearchForm } from '../../features/search/useSearchForm';

export function SearchScreen() {
  const { query, setQuery, searched, filter, setFilter, handleSearch, handleKeyDown } = useSearchForm();

  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <div className="bg-card border-b border-border px-12 py-5">
        <div className="max-w-[1100px] mx-auto">
          <SearchBar
            query={query}
            onChangeQuery={setQuery}
            onSearch={handleSearch}
            onKeyDown={handleKeyDown}
          />
          {searched && (
            <FilterBar
              filters={SEARCH_FILTERS}
              activeFilter={filter}
              onSelectFilter={setFilter}
            />
          )}
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-12 py-7">
        {!searched ? (
          <EmptyState />
        ) : (
          <>
            <p className="text-text-sub mb-5">
              <strong className="text-foreground">{MOCK_RIDES.length} viajes</strong> disponibles hacia{' '}
              <strong className="text-primary">{query}</strong> · Mañana, 07:30
            </p>
            <div className="grid grid-cols-2 gap-4">
              {MOCK_RIDES.map((ride) => <RideCard key={ride.id} ride={ride} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
