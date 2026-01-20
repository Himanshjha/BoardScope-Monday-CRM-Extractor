export default function LastSync({ lastSync }) {
  if (!lastSync) return null;

  return (
    <div className="text-xs text-gray-400">
      Last sync: {new Date(lastSync).toLocaleString()}
    </div>
  );
}
