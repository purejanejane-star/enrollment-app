type Props = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  payorName?: string;
};

export default function PayorDeleteModal({
  open,
  onClose,
  onConfirm,
  payorName,
}: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-800">
            Hapus Data Payor
          </h2>
        </div>

        {/* BODY */}
        <div className="px-5 py-5">
          <p className="text-sm text-gray-600 leading-relaxed">
            Apakah Anda yakin ingin menghapus data payor
            <span className="font-semibold text-gray-800"> {payorName}</span>?
          </p>

          <p className="text-xs text-gray-400 mt-2">
            Data yang dihapus tidak dapat dikembalikan.
          </p>
        </div>

        {/* FOOTER */}
        <div className="flex justify-end gap-3 px-5 py-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-medium transition"
          >
            Batal
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-medium transition"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}
