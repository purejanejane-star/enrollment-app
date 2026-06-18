"use client";

import Dropdown from "./Dropdown";
import { ADDRESS_TYPE_OPTIONS, TELFAX_TYPE_OPTIONS } from "./types";

type Props = {
  open: boolean;
  onClose: () => void;
  form: any;
  dispatch: any;
  onSubmit: (e: React.FormEvent) => void;
  isEdit: boolean;
  errors: any;
  clearError: (field: string) => void;
  submitting: boolean;
};

export default function PayorFormModal({
  open,
  onClose,
  form,
  dispatch,
  onSubmit,
  isEdit,
  errors,
  clearError,
  submitting,
}: Props) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full overflow-auto"
        style={{ maxWidth: "800px", maxHeight: "90vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div
          className="flex justify-between items-center px-6 py-4"
          style={{ borderBottom: "1px solid #e5e7eb" }}
        >
          <h2>{isEdit ? "Edit Payor" : "Registrasi Payor"}</h2>

          <button type="button" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* BODY */}
        <form onSubmit={onSubmit}>
          <div className="px-6 py-5">
            <div className="grid grid-cols-2 gap-4">
              {/* PAYOR ID */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium">Payor ID</label>

                <input
                  className="form-input"
                  value={form.payor_id || ""}
                  onChange={(e) => {
                    dispatch({
                      type: "SET_FIELD",
                      field: "payor_id",
                      value: e.target.value,
                    });

                    clearError("payor_id");
                  }}
                />

                {errors.payor_id && (
                  <p className="text-red-500 text-xs mt-1">{errors.payor_id}</p>
                )}
              </div>

              {/* POLICY NO */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium">Policy No</label>

                <input
                  className="form-input"
                  value={form.policy_no || ""}
                  onChange={(e) => {
                    dispatch({
                      type: "SET_FIELD",
                      field: "policy_no",
                      value: e.target.value,
                    });
                    clearError("policy_no");
                  }}
                />
                {errors.policy_no && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.policy_no}
                  </p>
                )}
              </div>

              {/* PAYOR NAME */}
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-sm font-medium">Payor Name</label>

                <input
                  className="form-input"
                  value={form.payor_name || ""}
                  onChange={(e) => {
                    dispatch({
                      type: "SET_FIELD",
                      field: "payor_name",
                      value: e.target.value,
                    });
                    clearError("payor_name");
                  }}
                />
                {errors.payor_name && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.payor_name}
                  </p>
                )}
              </div>

              {/* START DATE */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium">Start Date</label>

                <input
                  type="date"
                  className="form-input"
                  value={form.start_date || ""}
                  onChange={(e) => {
                    dispatch({
                      type: "SET_FIELD",
                      field: "start_date",
                      value: e.target.value,
                    });
                    clearError("start_date");
                  }}
                />
                {errors.start_date && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.start_date}
                  </p>
                )}
              </div>

              {/* END DATE */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium">End Date</label>

                <input
                  type="date"
                  className="form-input"
                  value={form.end_date || ""}
                  onChange={(e) => {
                    dispatch({
                      type: "SET_FIELD",
                      field: "end_date",
                      value: e.target.value,
                    });
                    clearError("end_date");
                  }}
                />
                {errors.end_date && (
                  <p className="text-red-500 text-xs mt-1">{errors.end_date}</p>
                )}
              </div>
            </div>

            {/* CONTACT */}
            <div className="mt-6 border-t pt-4">
              {/* HEADER */}
              <div className="flex justify-between items-center mb-3">
                <label className="text-sm font-medium">Contact</label>

                <button
                  type="button"
                  className="btn-link cursor-pointer"
                  onClick={() =>
                    dispatch({
                      type: "ADD_CONTACT",
                    })
                  }
                >
                  + Tambah Contact
                </button>
              </div>

              {/* CONTACT LIST */}
              {(form.contacts || []).map((contact: any, i: number) => (
                <div
                  key={i}
                  className="
                    w-full
                    border
                    border-gray-200
                    rounded-2xl
                    p-5
                    mb-4
                    bg-gray-50
                  "
                >
                  <div className="grid grid-cols-2 gap-4 w-full">
                    {/* ADDRESS TYPE */}
                    <Dropdown
                      value={contact.address_type}
                      options={ADDRESS_TYPE_OPTIONS}
                      placeholder="Pilih tipe alamat"
                      onChange={(val) =>
                        dispatch({
                          type: "UPDATE_CONTACT",
                          payload: {
                            index: i,
                            field: "address_type",
                            value: val,
                          },
                        })
                      }
                    />
                    {errors[`address_type_${i}`] && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors[`address_type_${i}`]}
                      </p>
                    )}

                    {/* TELFAX TYPE */}
                    <Dropdown
                      value={contact.telfax_type}
                      options={TELFAX_TYPE_OPTIONS}
                      placeholder="Pilih tipe kontak"
                      onChange={(val) =>
                        dispatch({
                          type: "UPDATE_CONTACT",
                          payload: {
                            index: i,
                            field: "telfax_type",
                            value: val,
                          },
                        })
                      }
                    />
                    {errors[`telfax_type_${i}`] && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors[`telfax_type_${i}`]}
                      </p>
                    )}

                    {/* ADDRESS */}
                    <input
                      className="form-input"
                      placeholder="Alamat"
                      value={contact.address || ""}
                      onChange={(e) =>
                        dispatch({
                          type: "UPDATE_CONTACT",
                          payload: {
                            index: i,
                            field: "address",
                            value: e.target.value,
                          },
                        })
                      }
                    />
                    {errors[`address_${i}`] && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors[`address_${i}`]}
                      </p>
                    )}

                    {/* TELFAX VALUE */}
                    <input
                      className="form-input"
                      placeholder="Nomor kontak"
                      value={contact.telfax_value || ""}
                      onChange={(e) =>
                        dispatch({
                          type: "UPDATE_CONTACT",
                          payload: {
                            index: i,
                            field: "telfax_value",
                            value: e.target.value,
                          },
                        })
                      }
                    />
                    {errors[`telfax_${i}`] && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors[`telfax_${i}`]}
                      </p>
                    )}
                  </div>

                  {/* DELETE BUTTON */}
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      className="text-red-500 text-sm cursor-pointer"
                      onClick={() =>
                        dispatch({
                          type: "DELETE_CONTACT",
                          payload: i,
                        })
                      }
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <div
            className="flex justify-end gap-3 px-6 py-4"
            style={{ borderTop: "1px solid #e5e7eb" }}
          >
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>

            <button
              type="submit"
              disabled={submitting}
              className={`cursor-pointer
    px-4 py-2 rounded-lg text-white transition
    ${
      submitting
        ? "bg-gray-400 cursor-not-allowed"
        : "bg-blue-600 hover:bg-blue-700"
    }
  `}
            >
              {submitting ? "Menyimpan..." : isEdit ? "Update" : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
