export default function SearchInput({ placeholder = "Search...", defaultValue = "" }) {
  return (
    <form className="mb-4">
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full max-w-sm rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-gold focus:outline-none sm:w-72"
      />
    </form>
  );
}
