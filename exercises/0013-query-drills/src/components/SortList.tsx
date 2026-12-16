export type SortOptions = "title" | "year";

export type SortListProps = {
  sortBy: SortOptions;
  available: boolean;
  onChange: (option: SortOptions) => void;
  onToggle: (flag: boolean) => void;
};

export function SortList({
  sortBy,
  onChange,
  available,
  onToggle,
}: SortListProps) {
  return (
    <div>
      <select
        onChange={(e) => onChange(e.target.value as SortOptions)}
        value={sortBy}
      >
        <option value="title">{`Title (A–Z)`}</option>
        <option value="year">{`Year (oldest first)`}</option>
      </select>

      <label htmlFor="available">Show available</label>
      <input
        id="available"
        type="checkbox"
        checked={available}
        onChange={() => onToggle(!available)}
      />
    </div>
  );
}
