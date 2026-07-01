"use client";

type Props = {
  search: string;
  setSearch: (value: string) => void;
};

export default function SearchBar({
  search,
  setSearch,
}: Props) {
  return (
    <div className="mb-10">
      <input
        type="text"
        placeholder="🔍 Search menu..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border rounded-xl px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
}