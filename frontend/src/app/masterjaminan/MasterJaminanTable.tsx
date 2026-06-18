"use client";

import { RefObject } from "react";
import { MasterJaminan } from "@/types";
import { PER_PAGE } from "./types";

type Props = {
  loading: boolean;
  filtered: MasterJaminan[];
  pageData: MasterJaminan[];
  // Select
  allSelected: boolean;
  selectedIds: string[];
  toggleSelectAll: () => void;
  toggleSelect: (id: string) => void;
  // Badge
  coverageBadgeColor: (coverage: string) => string;
  // Row actions
  rowMenuRef: RefObject<HTMLDivElement | null>;
  openRowMenu: string | null;
  setOpenRowMenu: (
    id: string | null | ((prev: string | null) => string | null)
  ) => void;
  onGoToPlan: (program_id: string) => void;
  onEdit: (item: MasterJaminan) => void;
  onDelete: (program_id: string) => void;
  // Pagination
  safePage: number;
  totalPages: number;
  getPageNumbers: () => (number | "...")[];
  setCurrentPage: (p: number | ((prev: number) => number)) => void;
};

export default function MasterJaminanTable({
  loading,
  filtered,
  pageData,
  allSelected,
  selectedIds,
  toggleSelectAll,
  toggleSelect,
  coverageBadgeColor,
  rowMenuRef,
  openRowMenu,
  setOpenRowMenu,
  onGoToPlan,
  onEdit,
  onDelete,
  safePage,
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

  if (filtered.length === 0) {
    return (
      <div className="empty-state" style={{ padding: "48px" }}>
        Tidak ada data yang sesuai pencarian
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
              <th>Program ID</th>
              <th>Nama Program</th>
              <th>Payor ID</th>
              <th>Coverage</th>
              <th></th>
              <th style={{ width: "50px" }}></th>
            </tr>
          </thead>
          <tbody>
            {pageData.map((item) => (
              <tr key={item.program_id}>
                {/* Checkbox */}
                <td style={{ paddingLeft: "20px" }}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(item.program_id)}
                    onChange={() => toggleSelect(item.program_id)}
                  />
                </td>

                {/* Program ID */}
                <td>
                  <span className="badge">{item.program_id}</span>
                </td>

                {/* Nama Program */}
                <td style={{ fontWeight: 500 }}>{item.program_name || "-"}</td>

                {/* Payor ID */}
                <td>{item.payor_id || "-"}</td>

                {/* Coverage Badge */}
                <td>
                  {item.coverage ? (
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${coverageBadgeColor(
                        item.coverage
                      )}`}
                    >
                      {item.coverage}
                    </span>
                  ) : (
                    "-"
                  )}
                </td>

                {/* Daftar Plan */}
                <td>
                  <div className="action-buttons">
                    <button
                      type="button"
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300 transition-colors"
                      onClick={() => onGoToPlan(item.program_id)}
                    >
                      Daftar Plan
                    </button>
                  </div>
                </td>

                {/* Row Menu ••• */}
                <td style={{ position: "relative" }}>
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
                        prev === item.program_id ? null : item.program_id
                      )
                    }
                  >
                    •••
                  </button>
                  {openRowMenu === item.program_id && (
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
                        className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-gray-700"
                        onClick={() => onEdit(item)}
                      >
                        Edit
                      </button>
                      <div style={{ borderTop: "1px solid #f0f0f0" }} />
                      <button
                        className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-red-600"
                        onClick={() => {
                          onDelete(item.program_id);
                          setOpenRowMenu(null);
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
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
            {(safePage - 1) * PER_PAGE + 1}–
            {Math.min(safePage * PER_PAGE, filtered.length)}
          </strong>{" "}
          dari <strong>{filtered.length}</strong> program
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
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
              <span
                key={`ellipsis-${i}`}
                className="text-sm text-gray-400 px-1"
              >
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
                  fontWeight: safePage === p ? 600 : 400,
                  background: safePage === p ? "#1d4ed8" : "white",
                  color: safePage === p ? "white" : "#374151",
                  borderColor: safePage === p ? "#1d4ed8" : "#e5e7eb",
                }}
              >
                {p}
              </button>
            )
          )}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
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
