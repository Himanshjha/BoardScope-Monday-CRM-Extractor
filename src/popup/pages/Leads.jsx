import RecordTable from "../components/RecordTable.jsx";

export default function Leads({ data, query }) {
  const records = (data.leads || []).filter(r =>
    JSON.stringify(r).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <RecordTable
      boardType="leads"
      records={records}
      fields={["name", "company", "status", "owner"]}
    />
  );
}
