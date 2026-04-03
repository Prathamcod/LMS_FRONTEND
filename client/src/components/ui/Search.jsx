import { Search as SearchIcon } from "lucide-react";

const Search = () => {
  return (
    <div className="w-full">
      <div className="relative w-full">
        <input
          type="search"
          placeholder="Search courses, skills, or instructors"
          aria-label="Search"
          className="w-full rounded-xl border border-gray-200 bg-gray-50 py-2.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition-all duration-200 placeholder:text-gray-500 hover:border-gray-300 focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-200"
        />
        <SearchIcon
          size={17}
          strokeWidth={2.2}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
        />
      </div>
    </div>
  );
};

export default Search;
