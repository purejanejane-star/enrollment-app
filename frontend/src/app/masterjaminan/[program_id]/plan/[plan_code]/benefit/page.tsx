"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import api from "@/lib/api";
import { Benefit } from "@/types";

const emptyForm = {
  benefit_id: "",
  payor_id: "",
  coverage: "",
  plan_code: "",
  benefit_name: "",
  description: "",
  limit: "",
  benefit_status: "",
  program_id: "",
};

export default function BenefitPage() {
  const router = useRouter();
  const params = useParams();
  const programId = params.program_id as string;
  const planCode = params.plan_code as string;

  const [list, setList] = useState<Benefit[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<Benefit | null>(null);
  const [form, setForm] = useState({
    ...emptyForm,
    plan_code: planCode,
    program_id: programId,
  });
  const [alert, setAlert] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/plan/${planCode}/benefit`);
      setList(res.data.data || []);
    } catch {
      showAlert("error", "Gagal memuat data benefit");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [planCode]);

  const showAlert = (type: "success" | "error", msg: string) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3500);
  };

  const openAdd = () => {
    setEditData(null);
    setForm({ ...emptyForm, plan_code: planCode, program_id: programId });
    setShowForm(true);
  };

  const openEdit = (item: Benefit) => {
    setEditData(item);
    setForm({ ...item });
    setShowForm(true);
  };

  const handleSubmit = async () => {
    try {
      if (editData) {
        await api.put(`/benefit/${editData.benefit_id}`, {
          payor_id: form.payor_id,
          coverage: form.coverage,
          benefit_name: form.benefit_name,
          description: form.description,
          limit: form.limit,
          benefit_status: form.benefit_status,
        });
        showAlert("success", "Benefit berhasil diupdate");
      } else {
        await api.post("/benefit", form);
        showAlert("success", "Benefit berhasil ditambahkan");
      }
      setShowForm(false);
      fetchData();
    } catch {
      showAlert("error", "Gagal menyimpan data benefit");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/benefit/${deleteTarget}`);
      showAlert("success", "Benefit berhasil dihapus");
      setDeleteTarget(null);
      fetchData();
    } catch {
      showAlert("error", "Gagal menghapus benefit");
      setDeleteTarget(null);
    }
  };

  const statusColor = (status: string) => {
    if (!status) return "";
    const s = status.toUpperCase();
    if (s === "ACTIVE") return "badge-success";
    if (s === "INACTIVE") return "badge-danger";
    return "";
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
        <button
          className="breadcrumb-link"
          onClick={() => router.push(`/masterjaminan/${programId}/plan`)}
        >
          Daftar Plan — {programId}
        </button>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">Benefit List — {planCode}</span>
      </div>

      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Benefit List</h1>
          <p className="page-subtitle">
            Program: <strong>{programId}</strong> &nbsp;·&nbsp; Plan:{" "}
            <strong>{planCode}</strong>
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          + Tambah Benefit
        </button>
      </div>

      {/* Table */}
      <div className="card">
        {loading ? (
          <div className="loading-state">Memuat data...</div>
        ) : list.length === 0 ? (
          <div className="empty-state">Belum ada benefit untuk plan ini</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Benefit ID</th>
                <th>Nama Benefit</th>
                <th>Coverage</th>
                <th>Limit</th>
                <th>Status</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {list.map((item) => (
                <tr key={item.benefit_id}>
                  <td>
                    <span className="badge">{item.benefit_id}</span>
                  </td>
                  <td>{item.benefit_name || "-"}</td>
                  <td>{item.coverage || "-"}</td>
                  <td>{item.limit || "-"}</td>
                  <td>
                    {item.benefit_status ? (
                      <span
                        className={`badge ${statusColor(item.benefit_status)}`}
                      >
                        {item.benefit_status}
                      </span>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td className="text-truncate">{item.description || "-"}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => openEdit(item)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => setDeleteTarget(item.benefit_id)}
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
            <div
              className="flex justify-between items-center px-6 py-4"
              style={{ borderBottom: "1px solid #f0f0f0" }}
            >
              <h2 className="text-lg font-semibold text-gray-800">
                {editData ? "Edit Benefit" : "Tambah Benefit"}
              </h2>
              <button
                className="text-gray-400 hover:text-gray-600 text-xl"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>
            <div className="px-6 py-5">
              <div className="grid grid-cols-4 gap-4">
                {!editData && (
                  <div className="col-span-2 flex flex-col gap-1">
                    <label className="text-sm font-medium text-gray-700">
                      Benefit ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                      style={{ outline: "none" }}
                      value={form.benefit_id}
                      onChange={(e) =>
                        setForm({ ...form, benefit_id: e.target.value })
                      }
                      placeholder="Contoh: BNF-001"
                    />
                  </div>
                )}

                {/* Nama Benefit */}
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Nama Benefit
                  </label>
                  <input
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    style={{ outline: "none" }}
                    value={form.benefit_name}
                    onChange={(e) =>
                      setForm({ ...form, benefit_name: e.target.value })
                    }
                    placeholder="Nama benefit"
                  />
                </div>

                {/*Payor ID */}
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

                {/* Limit */}
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Limit
                  </label>
                  <input
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    style={{ outline: "none" }}
                    value={form.limit}
                    onChange={(e) =>
                      setForm({ ...form, limit: e.target.value })
                    }
                    placeholder="Batas limit"
                  />
                </div>

                {/* Status */}
                <div className="col-span-2 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <select
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    style={{ outline: "none" }}
                    value={form.benefit_status}
                    onChange={(e) =>
                      setForm({ ...form, benefit_status: e.target.value })
                    }
                  >
                    <option value="">-- Pilih Status --</option>
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                  </select>
                </div>

                {/* Deskripsi */}
                <div className="col-span-4 flex flex-col gap-1">
                  <label className="text-sm font-medium text-gray-700">
                    Deskripsi
                  </label>
                  <textarea
                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-slate-800 bg-white resize-y min-h-[80px] outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    style={{ outline: "none" }}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Deskripsi benefit"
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
                {editData ? "Simpan Perubahan" : "Tambah Benefit"}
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
                Yakin ingin menghapus benefit <strong>{deleteTarget}</strong>?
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
