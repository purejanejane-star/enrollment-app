type Props = {
  open: boolean;
  onClose: () => void;
  data: any;
};

export default function PayorDetailModal({ open, onClose, data }: Props) {
  if (!open || !data) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-xl rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <div>
            <h2 className="text-base font-semibold text-gray-800">
              Detail Payor
            </h2>

            <p className="text-xs text-gray-500 mt-0.5">
              Informasi lengkap data payor
            </p>
          </div>
        </div>

        {/* BODY */}
        <div className="p-2.5 space-y-2.5 max-h-[80vh] overflow-auto">
          {/* INFO UTAMA */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Payor ID</p>

              <p className="text-sm font-semibold text-gray-800">
                {data.policy.payor_id}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Policy No</p>

              <p className="text-sm font-semibold text-gray-800">
                {data.policy.policy_no}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Nama Payor</p>

              <p className="text-sm font-semibold text-gray-800">
                {data.policy.payor_name}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Periode</p>

              <p className="text-sm font-semibold text-gray-800">
                {data.policy.start_date
                  ? new Date(data.policy.start_date).toLocaleDateString("id-ID")
                  : "-"}
                {" - "}
                {data.policy.end_date
                  ? new Date(data.policy.end_date).toLocaleDateString("id-ID")
                  : "-"}
              </p>
            </div>
          </div>

          {/* ALAMAT */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-800">Alamat</h3>

              <span className="text-xs text-gray-400">
                {data.addresses?.length || 0} data
              </span>
            </div>

            <div className="space-y-2">
              {data.addresses?.map((addr: any, i: number) => (
                <div key={i} className="border border-gray-100 rounded-lg p-2">
                  <p className="text-xs text-sky-600 font-medium mb-1">
                    {addr.address_type}
                  </p>

                  <p className="text-sm text-gray-700 leading-relaxed">
                    {addr.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* TELEPON */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-800">
                Telepon / Fax
              </h3>

              <span className="text-xs text-gray-400">
                {data.telfaxes?.length || 0} data
              </span>
            </div>

            <div className="space-y-2">
              {data.telfaxes?.map((tel: any, i: number) => (
                <div
                  key={i}
                  className="border border-gray-100 rounded-lg p-2 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs text-emerald-600 font-medium">
                      {tel.telfax_type}
                    </p>

                    <p className="text-sm text-gray-700 mt-1">
                      {tel.telfax_value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="px-4 py-3 border-t border-gray-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm rounded-lg bg-gray-100 hover:bg-gray-200 transition"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
