import useToast from "../hooks/useToast";

export default function HomePage() {
  const { showToast } = useToast();

  return (
    <div className="p-10 flex gap-3">
      <button
        onClick={() => showToast("Data berhasil disimpan", "success")}
        className="
          bg-green-600
          text-white
          px-4
          py-2
          rounded-lg
        "
      >
        Success Toast
      </button>

      <button
        onClick={() => showToast("Terjadi kesalahan sistem", "error")}
        className="
          bg-red-600
          text-white
          px-4
          py-2
          rounded-lg
        "
      >
        Error Toast
      </button>

      <button
        onClick={() => showToast("Sedang memproses data...", "loading", 5000)}
        className="
          bg-blue-600
          text-white
          px-4
          py-2
          rounded-lg
        "
      >
        Loading Toast
      </button>
    </div>
  );
}
