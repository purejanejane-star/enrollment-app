type Props = {
  data: any[];
  loading: boolean;
  onDetail: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
};

export default function PayorTable({
  data,
  loading,
  onDetail,
  onDelete,
  onEdit,
}: Props) {
  return (
    <div className="table-wrapper">
      <table className="w-auto min-w-full">
        <thead>
          <tr>
            <th>Payor ID</th>
            <th>Policy No</th>
            <th>Payor Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th className="w-1 whitespace-nowrap" />
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan={7}>Memuat data...</td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={7}>Belum ada data payor</td>
            </tr>
          ) : (
            data.map((p, i) => (
              <tr key={p.payor_id}>
                <td>{p.payor_id}</td>
                <td>{p.policy_no}</td>
                <td>{p.payor_name}</td>
                <td>
                  {p.start_date
                    ? new Date(p.start_date).toLocaleDateString("id-ID")
                    : "-"}
                </td>
                <td>
                  {p.end_date
                    ? new Date(p.end_date).toLocaleDateString("id-ID")
                    : "-"}
                </td>

                <td>
                  <div className="flex items-center gap-4">
                    {/* VIEW */}
                    <button
                      onClick={() => onDetail(p.payor_id)}
                      className="px-2.5 py-1 text-[12px] font-medium text-white rounded bg-sky-500 hover:bg-sky-600 transition"
                    >
                      View
                    </button>

                    {/* EDIT */}
                    <button
                      onClick={() => onEdit(p.payor_id)}
                      className="px-2.5 py-1 text-[12px] font-medium text-white rounded bg-cyan-500 hover:bg-cyan-600 transition"
                    >
                      Edit
                    </button>

                    {/* DELETE */}
                    <button
                      onClick={() => onDelete(p.payor_id)}
                      className="px-2.5 py-1 text-[12px] font-medium text-white rounded bg-red-500 hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
