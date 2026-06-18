"use client";

import { RefObject } from "react";

type Props = {
  search: string;
  onSearchChange: (val: string) => void;
  onAdd: () => void;
  actionsRef: RefObject<HTMLDivElement | null>;
  showActionsMenu: boolean;
  setShowActionsMenu: (v: boolean) => void;
  selectedCount: number;
  onBulkDelete: () => void;
  showFilter: boolean;
  setShowFilter: (v: boolean) => void;
  filterStatus: string;
  filterPayor: string;
  onFilterChange: (key: "status" | "payor", val: string) => void;
  onResetFilter: () => void;
};

export default function PesertaToolbar({
  search,
  onSearchChange,
  onAdd,
  actionsRef,
  showActionsMenu,
  setShowActionsMenu,
  selectedCount,
  onBulkDelete,
  showFilter,
  setShowFilter,
  filterStatus,
  filterPayor,
  onFilterChange,
  onResetFilter,
}: Props) {
  const hasFilter = !!filterStatus || !!filterPayor;

  return (
    <div>
      {/* ── Main toolbar ── */}
      <div
        className="flex items-center justify-between flex-wrap gap-3"
        style={{ padding: "16px 20px", borderBottom: "1px solid #f0f0f0" }}
      >
        {/* Kiri: search + filter */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Search */}
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#9ca3af",
                fontSize: "14px",
              }}
            >
              🔍
            </span>
            <input
              type="text"
              placeholder="Cari nama atau Reg.No..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              style={{
                paddingLeft: "32px",
                paddingRight: "12px",
                height: "36px",
                width: "240px",
              }}
            />
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-1.5 border rounded-lg text-sm hover:bg-gray-50"
            style={{
              height: "36px",
              padding: "0 12px",
              borderColor: hasFilter ? "#1d4ed8" : "#e5e7eb",
              color: hasFilter ? "#1d4ed8" : "#374151",
              background: hasFilter ? "#eff6ff" : "white",
            }}
          >
            ⚙ Filter
            {hasFilter && (
              <span
                className="rounded-full bg-blue-600 text-white"
                style={{
                  fontSize: "10px",
                  width: "16px",
                  height: "16px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                !
              </span>
            )}
          </button>

          {hasFilter && (
            <button
              onClick={onResetFilter}
              className="text-sm text-gray-400 hover:text-gray-600"
              style={{ padding: "0 4px" }}
            >
              Reset
            </button>
          )}
        </div>

        {/* Kanan: actions + tambah */}
        <div className="flex items-center gap-2">
          {/* Actions dropdown */}
          <div style={{ position: "relative" }} ref={actionsRef}>
            <button
              onClick={() => setShowActionsMenu(!showActionsMenu)}
              className="flex items-center gap-1.5 border border-gray-200 rounded-lg text-sm hover:bg-gray-50"
              style={{
                height: "36px",
                padding: "0 12px",
                background: "white",
                color: "#374151",
              }}
            >
              Aksi
              {selectedCount > 0 && (
                <span
                  className="rounded-full bg-blue-600 text-white"
                  style={{
                    fontSize: "10px",
                    width: "18px",
                    height: "18px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {selectedCount}
                </span>
              )}
              <span style={{ fontSize: "10px" }}>▼</span>
            </button>
            {showActionsMenu && (
              <div
                className="absolute bg-white rounded-lg shadow-lg z-50"
                style={{
                  right: 0,
                  top: "calc(100% + 4px)",
                  minWidth: "160px",
                  border: "1px solid #e5e7eb",
                }}
              >
                <button
                  className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-red-600"
                  onClick={onBulkDelete}
                >
                  Hapus yang dipilih
                </button>
              </div>
            )}
          </div>

          {/* Tambah peserta */}
          <button
            onClick={onAdd}
            className="flex items-center gap-1.5 text-sm font-medium text-white rounded-lg"
            style={{
              height: "36px",
              padding: "0 14px",
              background: "#1d4ed8",
            }}
          >
            + Tambah Peserta
          </button>
        </div>
      </div>

      {/* ── Filter panel ── */}
      {showFilter && (
        <div
          className="flex items-center gap-4 flex-wrap"
          style={{
            padding: "12px 20px",
            borderBottom: "1px solid #f0f0f0",
            background: "#fafafa",
          }}
        >
          {/* Filter Status */}
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-500">Status:</label>
            <select
              value={filterStatus}
              onChange={(e) => onFilterChange("status", e.target.value)}
              className="border border-gray-200 rounded-lg text-sm"
              style={{ height: "32px", padding: "0 8px", background: "white" }}
            >
              <option value="">Semua</option>
              <option value="Y">Aktif</option>
              <option value="N">Nonaktif</option>
            </select>
          </div>

          {/* Filter Payor */}
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-500">Payor ID:</label>
            <input
              type="text"
              placeholder="Masukkan Payor ID"
              value={filterPayor}
              onChange={(e) => onFilterChange("payor", e.target.value)}
              className="border border-gray-200 rounded-lg text-sm"
              style={{
                height: "32px",
                padding: "0 8px",
                width: "160px",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
