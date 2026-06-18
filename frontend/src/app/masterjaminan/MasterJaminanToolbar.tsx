"use client";

import { RefObject } from "react";
import { COVERAGE_OPTIONS } from "./types";

type Props = {
  // Search
  search: string;
  onSearchChange: (val: string) => void;
  // Add
  onAdd: () => void;
  // Actions menu
  actionsRef: RefObject<HTMLDivElement | null>;
  showActionsMenu: boolean;
  setShowActionsMenu: (v: boolean | ((prev: boolean) => boolean)) => void;
  selectedCount: number;
  onBulkDelete: () => void;
  // Filter
  showFilter: boolean;
  setShowFilter: (v: boolean | ((prev: boolean) => boolean)) => void;
  filterCoverage: string;
  onFilterChange: (val: string) => void;
  onResetFilter: () => void;
};

export default function MasterJaminanToolbar({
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
  filterCoverage,
  onFilterChange,
  onResetFilter,
}: Props) {
  return (
    <>
      {/* ── Toolbar ── */}
      <div
        className="flex items-center gap-3 flex-wrap"
        style={{ padding: "16px 20px", borderBottom: "1px solid #f0f0f0" }}
      >
        {/* Search */}
        <div className="relative flex-1" style={{ minWidth: "220px" }}>
          <svg
            className="absolute text-gray-400"
            style={{ left: "10px", top: "50%", transform: "translateY(-50%)" }}
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari program, payor, atau coverage..."
            className="border border-gray-200 rounded-lg text-sm w-full"
            style={{ padding: "8px 12px 8px 34px", outline: "none" }}
          />
        </div>

        {/* Add Button */}
        <button className="btn btn-primary" onClick={onAdd}>
          <span style={{ fontSize: "16px", lineHeight: 1 }}>+</span>
          Tambah Program
        </button>

        {/* Actions Dropdown */}
        <div className="relative" ref={actionsRef}>
          <button
            className="btn btn-outline flex items-center gap-2"
            onClick={() => setShowActionsMenu((v) => !v)}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
            Aksi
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
                className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-gray-700"
                onClick={() => setShowActionsMenu(false)}
              >
                Export CSV
              </button>
              <button
                className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-gray-700"
                onClick={() => setShowActionsMenu(false)}
              >
                Export Excel
              </button>
              <div style={{ borderTop: "1px solid #f0f0f0" }} />
              <button
                className="w-full text-left text-sm px-4 py-2 hover:bg-gray-50 text-red-600"
                onClick={onBulkDelete}
              >
                Hapus Terpilih ({selectedCount})
              </button>
            </div>
          )}
        </div>

        {/* Filter Button */}
        <button
          className="btn btn-outline flex items-center gap-2"
          onClick={() => setShowFilter((v) => !v)}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filter
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* ── Filter Bar ── */}
      {showFilter && (
        <div
          className="flex items-center gap-3 flex-wrap"
          style={{
            padding: "12px 20px",
            backgroundColor: "#f9fafb",
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <select
            value={filterCoverage}
            onChange={(e) => onFilterChange(e.target.value)}
            className="border border-gray-200 rounded-lg text-sm"
            style={{ padding: "7px 12px", outline: "none" }}
          >
            <option value="">Semua Coverage</option>
            {COVERAGE_OPTIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <button
            className="btn btn-outline text-sm"
            style={{ padding: "7px 14px" }}
            onClick={onResetFilter}
          >
            Reset Filter
          </button>
        </div>
      )}
    </>
  );
}
