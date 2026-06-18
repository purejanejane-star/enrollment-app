"use client";

import { MasterJaminan } from "@/types";
import { COVERAGE_OPTIONS, FormData } from "./types";

type FormModalProps = {
  show: boolean;
  editData: MasterJaminan | null;
  form: FormData;
  setForm: (form: FormData) => void;
  onClose: () => void;
  onSubmit: () => void;
};

type DeleteModalProps = {
  deleteTarget: string | null;
  onClose: () => void;
  onConfirm: () => void;
};

export function FormModal({
  show,
  editData,
  form,
  setForm,
  onClose,
  onSubmit,
}: FormModalProps) {
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full overflow-auto"
        style={{ maxWidth: "600px", maxHeight: "90vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex justify-between items-center px-6 py-4"
          style={{ borderBottom: "1px solid #f0f0f0" }}
        >
          <h2 className="text-lg font-semibold text-gray-800">
            {editData ? "Edit Program Jaminan" : "Tambah Program Jaminan"}
          </h2>
          <button
            className="text-gray-400 hover:text-gray-600 text-xl"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          <div className="grid grid-cols-2 gap-4">
            {!editData && (
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">
                  Program ID <span className="text-red-500">*</span>
                </label>
                <input
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                  style={{ outline: "none" }}
                  value={form.program_id}
                  onChange={(e) =>
                    setForm({ ...form, program_id: e.target.value })
                  }
                  placeholder="Contoh: PRG-001"
                />
              </div>
            )}
            <div className="col-span-2 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Payor ID
              </label>
              <input
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                style={{ outline: "none" }}
                value={form.payor_id}
                onChange={(e) => setForm({ ...form, payor_id: e.target.value })}
                placeholder="ID payor terkait"
              />
            </div>
            <div className="col-span-2 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Coverage
              </label>
              <select
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                style={{ outline: "none" }}
                value={form.coverage}
                onChange={(e) => setForm({ ...form, coverage: e.target.value })}
              >
                <option value="">-- Pilih Coverage --</option>
                {COVERAGE_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-2 flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">
                Nama Program
              </label>
              <input
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                style={{ outline: "none" }}
                value={form.program_name}
                onChange={(e) =>
                  setForm({ ...form, program_name: e.target.value })
                }
                placeholder="Nama lengkap program jaminan"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex justify-end gap-3 px-6 py-4"
          style={{ borderTop: "1px solid #f0f0f0" }}
        >
          <button
            className="px-5 py-2 rounded-lg text-sm font-medium text-gray-700"
            style={{ border: "1px solid #d1d5db" }}
            onClick={onClose}
          >
            Batal
          </button>
          <button
            className="px-5 py-2 rounded-lg text-sm font-medium text-white bg-blue-700 hover:bg-blue-800"
            onClick={onSubmit}
          >
            {editData ? "Simpan Perubahan" : "Tambah Program"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function DeleteModal({
  deleteTarget,
  onClose,
  onConfirm,
}: DeleteModalProps) {
  if (!deleteTarget) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Konfirmasi Hapus</h2>
        </div>
        <div className="modal-body">
          <p>
            Yakin ingin menghapus program <strong>{deleteTarget}</strong>?
          </p>
          <p className="text-muted">Tindakan ini tidak dapat dibatalkan.</p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>
            Batal
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}
