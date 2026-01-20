export default function SearchBar({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder="Search..."
      className="w-full px-2 py-1 text-sm rounded bg-gray-800 outline-none"
    />
  );
}
