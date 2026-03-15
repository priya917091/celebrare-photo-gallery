function SearchBar({ search, setSearch }) {

  return (

    <div className="max-w-xl mx-auto mb-10">

      <input
        type="text"
        placeholder="🔍 Search photos by author..."
        value={search}
        onChange={(e) => setSearch(e.target.value.toLowerCase())}
        className="
        w-full
        p-3
        rounded-lg
        border
        border-gray-300
        shadow-sm
        focus:outline-none
        focus:ring-2
        focus:ring-black
        "
      />

    </div>

  );
}

export default SearchBar;