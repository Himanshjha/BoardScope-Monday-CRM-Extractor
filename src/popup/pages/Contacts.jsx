import RecordTable from "../components/RecordTable.jsx";

export default function Contacts({ data, query }) {
  const records = (data.contacts || []).filter(r =>
    JSON.stringify(r).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <RecordTable
      boardType="contacts"
      records={records}
      fields={["name", "email", "phone", "account", "owner"]}
    />
  );
}
