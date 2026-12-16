import type { GenreFilter } from "../api";
import { GENRES } from "../server";

export type GenreSelectProps = {
  selectedGenre: GenreFilter;
  onChange: (genre: GenreFilter) => void;
};

export function GenreSelect({ selectedGenre, onChange }: GenreSelectProps) {
  return (
    <select
      onChange={(e) => onChange(e.target.value as GenreFilter)}
      value={selectedGenre}
    >
      <option value="all">All</option>
      {GENRES.map((value, index) => (
        <option key={index} value={value}>
          {value}
        </option>
      ))}
    </select>
  );
}
