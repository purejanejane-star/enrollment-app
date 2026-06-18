"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import api from "@/lib/api";
import { Plan } from "@/types";

const emptyForm = {
  plan_code: "",
  program_id: "",
  payor_id: "",
  coverage: "",
  year_limit: "",
  plan_name: "",
  plan_desc: "",
  plan_type: "",
};

export default function PlanPage() {
  const router = useRouter();
  const params = useParams();
  const programId = params.program_id as string;

  const [list, setList] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<Plan | null>(null);
  const [form, setForm] = useState({ ...emptyForm, program_id: programId });
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/program/${programId}/plan`);
      setList(res.data.data || []);
    } catch {
      showAlert("error", "Gagal memuat data plan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [programId]);

  const showAlert = (type: "success" | "error", msg: string) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3500);
  };

  const openAdd = () => {
    setEditData(null);
    setForm({ ...emptyForm, program_id: programId });
    setShowForm(true);
  };

  const openEdit = (item: Plan) => {
    setEditData(item);
    setForm({ ...item });
    setShowForm(true);
  };

  const handleSubmit = async () => {
    try {
      if (editData) {
        await api.put(`/plan/${editData.plan_code}`, {
          payor_id: form.payor_id,
          coverage: form.coverage,
          year_limit: form.year_limit,
          plan_name: form.plan_name,
          plan_desc: form.plan_desc,
          plan_type: form.plan_type,
        });
        showAlert("success", "Plan berhasil diupdate");
      } else {
        await api.post("/plan", form);
        showAlert("success", "Plan berhasil ditambahkan");
      }
      setShowForm(false);
      fetchData();
    } catch {
      showAlert("error", "Gagal menyimpan data plan");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/plan/${deleteTarget}`);
      showAlert("success", "Plan berhasil dihapus");
      setDeleteTarget(null);
      fetchData();
    } catch {
      showAlert("error", "Gagal menghapus plan");
      setDeleteTarget(null);
    }
  };

  return (
    <div className="page-container">
      {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button
          className="breadcrumb-link"
          onClick={() => router.push("/masterjaminan")}
        >
          Registrasi Program Jaminan
        </button>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">Daftar Plan — {programId}</span>
      </div>

      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Daftar Plan</h1>
          <p className="page-subtitle">
            Program: <strong>{programId}</strong>
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Tambah Plan
        </button>
      </div>

      {/* Table */}
      <div className="card">
        {loading ? (
          <div className="loading-state">Memuat data...</div>
        ) : list.length === 0 ? (
          <div className="empty-state">Belum ada plan untuk program ini</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Plan Code</th>
                <th>Nama Plan</th>
                <th>Type</th>
                <th>Coverage</th>
                <th>Year Limit</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {list.map((item) => (
                <tr key={item.plan_code}>
                  <td>
                    <span className="badge">{item.plan_code}</span>
                  </td>
                  <td>{item.plan_name || "-"}</td>
                  <td>{item.plan_type || "-"}</td>
                  <td>{item.coverage || "-"}</td>
                  <td>{item.year_limit || "-"}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                          router.push(
                            `/masterjaminan/${programId}/plan/${item.plan_code}/benefit`
                          )
                        }
                      >
                        Benefit List
                      </button>
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => openEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => setDeleteTarget(item.plan_code)}
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          onClick={() => setShowForm(false)}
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
                {editData ? "Edit Plan" : "Tambah Plan"}
              </h2>
              <button
                className="text-gray-400 hover:text-gray-600 text-xl"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5">
              <div className="grid grid-cols-4 gap-4">
                {!editData && (
                  <div className="col-span-2 flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Plan Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                      style={{ outline: "none" }}
                      value={form.plan_code}
                      onChange={(e) =>
                        setForm({ ...form, plan_code: e.target.value })
                      }
                      placeholder="Contoh: PLN-001"
                    />
                  </div>
                )}

                {/* Nama Plan */}
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Nama Plan
                  </label>
                  <input
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    style={{ outline: "none" }}
                    value={form.plan_name}
                    onChange={(e) =>
                      setForm({ ...form, plan_name: e.target.value })
                    }
                    placeholder="Nama plan"
                  />
                </div>

                {/* plan type */}
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Plan Type
                  </label>
                  <input
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    style={{ outline: "none" }}
                    value={form.plan_type}
                    onChange={(e) =>
                      setForm({ ...form, plan_type: e.target.value })
                    }
                    placeholder="Contoh: GOLD, SILVER"
                  />
                </div>

                {/* Payor ID */}
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Payor ID
                  </label>
                  <input
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    style={{ outline: "none" }}
                    value={form.payor_id}
                    onChange={(e) =>
                      setForm({ ...form, payor_id: e.target.value })
                    }
                    placeholder="ID payor"
                  />
                </div>

                {/* Coverage */}
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Coverage
                  </label>
                  <select
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    style={{ outline: "none" }}
                    value={form.coverage}
                    onChange={(e) =>
                      setForm({ ...form, coverage: e.target.value })
                    }
                  >
                    <option value="">-- Pilih Coverage --</option>
                    <option value="Inpatient">Inpatient (IP)</option>
                    <option value="Outpatient">Outpatient (OP)</option>
                    <option value="Maternity">Maternity (MA)</option>
                    <option value="Glasses">Glasses (GL)</option>
                    <option value="Dental">Dental (DE)</option>
                    <option value="Special Care">Special Care (SC)</option>
                  </select>
                </div>

                {/* Year Limit */}
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Year Limit
                  </label>
                  <input
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    style={{ outline: "none" }}
                    value={form.year_limit}
                    onChange={(e) =>
                      setForm({ ...form, year_limit: e.target.value })
                    }
                    placeholder="Batas tahun"
                  />
                </div>

                {/* Deskripsi Plan */}
                <div className="col-span-4 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Deskripsi Plan
                  </label>
                  <textarea
                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-slate-800 bg-white resize-y min-h-[80px] outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    style={{ outline: "none" }}
                    value={form.plan_desc}
                    onChange={(e) =>
                      setForm({ ...form, plan_desc: e.target.value })
                    }
                    placeholder="Deskripsi plan"
                    rows={3}
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-outline"
                onClick={() => setShowForm(false)}
              >
                Batal
              </button>
              <button className="btn btn-primary" onClick={handleSubmit}>
                {editData ? "Simpan Perubahan" : "Tambah Plan"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm */}
      {deleteTarget && (
        <div className="modal-overlay" onClick={() => setDeleteTarget(null)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Konfirmasi Hapus</h2>
            </div>
            <div className="modal-body">
              <p>
                Yakin ingin menghapus plan <strong>{deleteTarget}</strong>?
              </p>
              <p className="text-muted">Tindakan ini tidak dapat dibatalkan.</p>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-outline"
                onClick={() => setDeleteTarget(null)}
              >
                Batal
              </button>
              <button className="btn btn-danger" onClick={handleDelete}>
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
