import DeleteButton from "./DeleteButton.jsx";

export default function RecordTable({ boardType, records, fields }) {
  return (
    <div className="space-y-2">
      {records.map(r => (
        <div
          key={r.id}
          className="bg-gray-800 rounded p-2 text-xs space-y-1"
        >
          {fields.map(f => (
            <div key={f}>
              <span className="text-gray-400">{f}:</span> {r[f] || "-"}
            </div>
          ))}
          <DeleteButton boardType={boardType} id={r.id} />
        </div>
      ))}
    </div>
  );
}
