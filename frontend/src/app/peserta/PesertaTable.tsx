"use client";

import { RefObject } from "react";
import {
  PesertaKeluargaRow,
  PER_PAGE,
  RELASI_BADGE_COLOR,
  STATUS_BADGE_COLOR,
} from "./types";

type Props = {
  loading: boolean;
  list: PesertaKeluargaRow[];
  total: number;
  // Select
  allSelected: boolean;
  selectedIds: number[];
  toggleSelectAll: () => void;
  toggleSelect: (id: number) => void;
  // Row actions
  rowMenuRef: RefObject<HTMLDivElement | null>;
  openRowMenu: number | null;
  setOpenRowMenu: (
    id: number | null | ((prev: number | null) => number | null)
  ) => void;
  onDelete: (peserta_id: number) => void;
  // Pagination
  currentPage: number;
  totalPages: number;
  getPageNumbers: () => (number | "...")[];
  setCurrentPage: (p: number | ((prev: number) => number)) => void;
};

export default function PesertaTable({
  loading,
  list,
  total,
  allSelected,
  selectedIds,
  toggleSelectAll,
  toggleSelect,
  rowMenuRef,
  openRowMenu,
  setOpenRowMenu,
  onDelete,
  currentPage,
  totalPages,
  getPageNumbers,
  setCurrentPage,
}: Props) {
  if (loading) {
    return (
      <div className="loading-state" style={{ padding: "48px" }}>
        Memuat data...
      </div>
    );
  }

  const safeList = Array.isArray(list) ? list : [];

  if (safeList.length === 0) {
    return (
      <div className="empty-state" style={{ padding: "48px" }}>
        Tidak ada data peserta yang ditemukan
      </div>
    );
  }

  return (
    <>
      {/* ── Table ── */}
      <div style={{ overflowX: "auto" }}>
        <table className="table" style={{ margin: 0 }}>
          <thead>
            <tr>
              <th style={{ width: "40px", paddingLeft: "20px" }}>
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={toggleSelectAll}
                />
              </th>
              <th>Reg.No</th>
              <th>Nama Tertanggung</th>
              <th>Nama Tertanggung Utama</th>
              <th>Tgl Lahir</th>
              <th>Relasi</th>
              <th>Jenis Kelamin</th>
              <th>Tgl Efektif</th>
              <th>No Kartu</th>
              <th>Status</th>
              <th style={{ width: "50px" }}></th>
            </tr>
          </thead>
          <tbody>
            {safeList.map((row) => {
              // Render peserta utama
              const allMembers = [
                { ...row.utama, isUtama: true },
                ...row.anggota.map((a) => ({ ...a, isUtama: false })),
              ];

              return allMembers.map((member, idx) => (
                <tr
                  key={member.peserta_id}
                  style={{
                    borderLeft:
                      idx === 0 ? "3px solid #1d4ed8" : "3px solid transparent",
                    background: idx === 0 ? "white" : "#fafafa",
                  }}
                >
                  {/* Checkbox */}
                  <td style={{ paddingLeft: "20px" }}>
                    {member.isUtama && (
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(member.peserta_id)}
                        onChange={() => toggleSelect(member.peserta_id)}
                      />
                    )}
                  </td>

                  {/* Reg.No */}
                  <td>
                    <span className="badge">{member.reg_no_full}</span>
                  </td>

                  {/* Nama tertanggung */}
                  <td style={{ fontWeight: member.isUtama ? 500 : 400 }}>
                    {member.nama}
                  </td>

                  {/* Nama tertanggung utama */}
                  <td style={{ color: "#6b7280", fontSize: "13px" }}>
                    {member.isUtama ? "-" : row.utama.nama}
                  </td>

                  {/* Tgl lahir */}
                  <td style={{ fontSize: "13px" }}>
                    {member.tgl_efektif
                      ? new Date(member.tgl_efektif).toLocaleDateString("id-ID")
                      : "-"}
                  </td>

                  {/* Relasi */}
                  <td>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        RELASI_BADGE_COLOR[member.relasi] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {member.relasi}
                    </span>
                  </td>

                  {/* Jenis kelamin — kosong, dari detail */}
                  <td style={{ color: "#9ca3af", fontSize: "12px" }}>-</td>

                  {/* Tgl efektif */}
                  <td style={{ fontSize: "13px" }}>
                    {member.tgl_efektif
                      ? new Date(member.tgl_efektif).toLocaleDateString("id-ID")
                      : "-"}
                  </td>

                  {/* No Kartu */}
                  <td style={{ fontSize: "13px", color: "#6b7280" }}>-</td>

                  {/* Status aktif */}
                  <td>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                        STATUS_BADGE_COLOR[member.status_aktif] ||
                        "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {member.status_aktif === "Y" ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>

                  {/* Row menu ••• — hanya peserta utama */}
                  <td style={{ position: "relative" }}>
                    {member.isUtama && (
                      <>
                        <button
                          className="text-gray-400 hover:text-gray-700 rounded px-2 py-1 hover:bg-gray-100"
                          style={{
                            fontSize: "18px",
                            lineHeight: 1,
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                          }}
                          onClick={() =>
                            setOpenRowMenu((prev) =>
                              prev === member.peserta_id
                                ? null
                                : member.peserta_id
                            )
                          }
                        >
                          •••
                        </button>
                        {openRowMenu === member.peserta_id && (
                          <div
                            ref={rowMenuRef}
                            className="absolute bg-white rounded-lg shadow-lg z-50"
                            style={{
                              right: "8px",
                              top: "calc(100% - 4px)",
                              minWidth: "150px",
                              border: "1px solid #e5e7eb",
                            }}
                          >
                            <button
                              className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-red-600"
                              onClick={() => {
                                onDelete(member.peserta_id);
                                setOpenRowMenu(null);
                              }}
                            >
                              Nonaktifkan
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </td>
                </tr>
              ));
            })}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ── */}
      <div
        className="flex items-center justify-between flex-wrap gap-3"
        style={{ padding: "14px 20px", borderTop: "1px solid #f0f0f0" }}
      >
        <span className="text-sm text-gray-500">
          Menampilkan{" "}
          <strong>
            {(currentPage - 1) * PER_PAGE + 1}–
            {Math.min(currentPage * PER_PAGE, total)}
          </strong>{" "}
          dari <strong>{total}</strong> peserta
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="border border-gray-200 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "white",
            }}
          >
            ‹
          </button>
          {getPageNumbers().map((p, i) =>
            p === "..." ? (
              <span key={`e-${i}`} className="text-sm text-gray-400 px-1">
                …
              </span>
            ) : (
              <button
                key={p}
                onClick={() => setCurrentPage(p as number)}
                className="border rounded-lg text-sm hover:bg-gray-50"
                style={{
                  width: "32px",
                  height: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: currentPage === p ? 600 : 400,
                  background: currentPage === p ? "#1d4ed8" : "white",
                  color: currentPage === p ? "white" : "#374151",
                  borderColor: currentPage === p ? "#1d4ed8" : "#e5e7eb",
                }}
              >
                {p}
              </button>
            )
          )}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="border border-gray-200 rounded-lg text-sm hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "white",
            }}
          >
            ›
          </button>
        </div>
      </div>
    </>
  );
}
