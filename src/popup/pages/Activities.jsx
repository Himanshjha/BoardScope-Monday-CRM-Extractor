import RecordTable from "../components/RecordTable.jsx";

export default function Activities({ data, query }) {
  const records = (data.activities || []).filter(r =>
    JSON.stringify(r).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <RecordTable
      boardType="activities"
      records={records}
      fields={["type", "subject", "date", "linkedTo"]}
    />
  );
}
