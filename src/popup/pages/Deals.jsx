import RecordTable from "../components/RecordTable.jsx";

export default function Deals({ data, query }) {
  const records = (data.deals || []).filter(r =>
    JSON.stringify(r).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <RecordTable
      boardType="deals"
      records={records}
      fields={["name", "value", "stage", "group", "owner"]}
    />
  );
}
