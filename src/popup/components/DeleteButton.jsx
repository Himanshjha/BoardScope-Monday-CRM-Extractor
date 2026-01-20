import { deleteRecord } from "../../storage/storageService.js";

export default function DeleteButton({ boardType, id }) {
  return (
    <button
      onClick={() => deleteRecord(boardType, id)}
      className="text-red-400 text-xs"
    >
      Delete
    </button>
  );
}
