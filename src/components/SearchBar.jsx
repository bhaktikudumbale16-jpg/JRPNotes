
import { Search } from "lucide-react";

function SearchBar({ value, onChange, placeholder = "Search resources..." }) {
  return (
    <div className="search-bar">
      <Search size={19} />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export default SearchBar;
