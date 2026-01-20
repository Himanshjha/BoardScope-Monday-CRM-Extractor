export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className="flex gap-1">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`flex-1 py-1 rounded text-xs ${
            active === tab ? "bg-indigo-600" : "bg-gray-700"
          }`}
        >
          {tab.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
