import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import FilterSelect from './FilterSelect';
import type { FilterCounts, Filters, SelectFilterKey } from './exerciseFilters';

interface FilterBarProps {
  query: string;
  filters: Filters;
  counts: FilterCounts;
  onQueryChange: (value: string) => void;
  onFilterChange: (key: SelectFilterKey, value: string) => void;
  onClear: () => void;
}

function FilterSelects({
  filters,
  counts,
  onFilterChange,
}: Pick<FilterBarProps, 'filters' | 'counts' | 'onFilterChange'>): React.JSX.Element {
  return (
    <>
      <FilterSelect
        id="library-body-part"
        label="Body parts"
        value={filters.bodyPart}
        counts={counts.bodyPart}
        onChange={(value) => onFilterChange('bodyPart', value)}
      />
      <FilterSelect
        id="library-category"
        label="Categories"
        value={filters.category}
        counts={counts.category}
        onChange={(value) => onFilterChange('category', value)}
      />
      <FilterSelect
        id="library-equipment"
        label="Equipment"
        value={filters.equipment}
        counts={counts.equipment}
        onChange={(value) => onFilterChange('equipment', value)}
      />
    </>
  );
}

export default function FilterBar({
  query,
  filters,
  counts,
  onQueryChange,
  onFilterChange,
  onClear,
}: FilterBarProps): React.JSX.Element {
  return (
    <div className="flex flex-wrap gap-[0.6rem] p-[0.9rem] bg-charcoal [border:1px_solid_var(--border)] sticky top-nav z-[5]">
      <Input
        unstyled
        id="library-search"
        type="search"
        className="min-w-0 bg-black text-cream [border:1px_solid_var(--border)] py-[0.6rem] px-3 [font-family:inherit] text-[0.9rem] [font-weight:inherit] [font-style:inherit] [font-variant:inherit] [font-stretch:inherit] [line-height:inherit] flex-[2_1_220px] focus-visible:[outline:2px_solid_var(--gold)] focus-visible:outline-offset-[2px]"
        placeholder="Search exercises, e.g. deadlift"
        aria-label="Search exercises"
        value={query}
        onChange={(ev) => onQueryChange(ev.target.value)}
      />
      <FilterSelects filters={filters} counts={counts} onFilterChange={onFilterChange} />
      <Button
        variant="unstyled"
        type="button"
        className="flex-[0_0_auto] [background:transparent] text-gold [border:1px_solid_rgba(200,_168,_75,_0.45)] py-[0.6rem] px-4 font-condensed font-bold text-[0.85rem] tracking-[0.12em] uppercase [&:hover]:bg-gold-dim focus-visible:[outline:2px_solid_var(--gold)] focus-visible:outline-offset-[2px]"
        onClick={onClear}
      >
        Clear filters
      </Button>
    </div>
  );
}
