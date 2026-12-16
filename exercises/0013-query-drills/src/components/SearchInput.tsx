type SearchInputProps = {
  query: string;
  isFetching: boolean;
  onChange: (q: string) => void;
};

export function SearchInput({ query, isFetching, onChange }: SearchInputProps) {
  return (
    <div>
      <input
        placeholder="Search books"
        value={query}
        onChange={(e) => onChange(e.target.value)}
      />
      {isFetching && <span>Searching...</span>}
    </div>
  );
}
