"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { MasterJaminan } from "@/types";
import {
  EMPTY_FORM,
  COVERAGE_BADGE_COLOR,
  PER_PAGE,
  AlertState,
  FormData,
} from "./types";

export function useMasterJaminan() {
  const router = useRouter();

  // ── Data ───────────────────────────────────────────────────────────────────
  const [list, setList] = useState<MasterJaminan[]>([]);
  const [loading, setLoading] = useState(true);

  // ── Form ───────────────────────────────────────────────────────────────────
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState<MasterJaminan | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY_FORM);

  // ── Alert ──────────────────────────────────────────────────────────────────
  const [alert, setAlert] = useState<AlertState>(null);

  // ── Delete ─────────────────────────────────────────────────────────────────
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  // ── Toolbar ────────────────────────────────────────────────────────────────
  const [search, setSearch] = useState("");
  const [filterCoverage, setFilterCoverage] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [openRowMenu, setOpenRowMenu] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // ── Refs ───────────────────────────────────────────────────────────────────
  const actionsRef = useRef<HTMLDivElement>(null);
  const rowMenuRef = useRef<HTMLDivElement>(null);

  // ── API ────────────────────────────────────────────────────────────────────

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await api.get("/program");
      setList(res.data.data || []);
    } catch {
      showAlertMsg("error", "Gagal memuat data program jaminan");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async () => {
    try {
      if (editData) {
        await api.put(`/program/${editData.program_id}`, {
          payor_id: form.payor_id,
          coverage: form.coverage,
          program_name: form.program_name,
        });
        showAlertMsg("success", "Program berhasil diupdate");
      } else {
        await api.post("/program", form);
        showAlertMsg("success", "Program berhasil ditambahkan");
      }
      setShowForm(false);
      fetchData();
    } catch {
      showAlertMsg("error", "Gagal menyimpan data");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/program/${deleteTarget}`);
      showAlertMsg("success", "Program berhasil dihapus");
      setDeleteTarget(null);
      fetchData();
    } catch {
      showAlertMsg("error", "Gagal menghapus program");
      setDeleteTarget(null);
    }
  };

  // ── Alert ──────────────────────────────────────────────────────────────────

  const showAlertMsg = (type: "success" | "error", msg: string) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3500);
  };

  // ── Form helpers ───────────────────────────────────────────────────────────

  const openAdd = () => {
    setEditData(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEdit = (item: MasterJaminan) => {
    setEditData(item);
    setForm({
      program_id: item.program_id,
      payor_id: item.payor_id,
      coverage: item.coverage,
      program_name: item.program_name,
    });
    setShowForm(true);
    setOpenRowMenu(null);
  };

  // ── Navigation ─────────────────────────────────────────────────────────────

  const goToPlan = (program_id: string) => {
    router.push(`/masterjaminan/${program_id}/plan`);
  };

  // ── Outside click ──────────────────────────────────────────────────────────

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        actionsRef.current &&
        !actionsRef.current.contains(e.target as Node)
      ) {
        setShowActionsMenu(false);
      }
      if (
        rowMenuRef.current &&
        !rowMenuRef.current.contains(e.target as Node)
      ) {
        setOpenRowMenu(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // ── Filter ─────────────────────────────────────────────────────────────────

  const filtered = list.filter((item) => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      item.program_id.toLowerCase().includes(q) ||
      item.program_name?.toLowerCase().includes(q) ||
      item.payor_id?.toLowerCase().includes(q) ||
      item.coverage?.toLowerCase().includes(q);
    const matchCoverage = !filterCoverage || item.coverage === filterCoverage;
    return matchSearch && matchCoverage;
  });

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setCurrentPage(1);
  };

  const handleFilterChange = (val: string) => {
    setFilterCoverage(val);
    setCurrentPage(1);
  };

  const resetFilter = () => {
    setSearch("");
    setFilterCoverage("");
    setCurrentPage(1);
  };

  // ── Pagination ─────────────────────────────────────────────────────────────

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageData = filtered.slice(
    (safePage - 1) * PER_PAGE,
    safePage * PER_PAGE
  );

  const getPageNumbers = (): (number | "...")[] => {
    const pages: (number | "...")[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - safePage) <= 1) {
        pages.push(i);
      } else if (Math.abs(i - safePage) === 2) {
        pages.push("...");
      }
    }
    return pages.filter((v, i, arr) => !(v === "..." && arr[i - 1] === "..."));
  };

  // ── Select ─────────────────────────────────────────────────────────────────

  const allSelected =
    pageData.length > 0 &&
    pageData.every((r) => selectedIds.includes(r.program_id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds((prev) =>
        prev.filter((id) => !pageData.map((r) => r.program_id).includes(id))
      );
    } else {
      setSelectedIds((prev) => [
        ...prev,
        ...pageData.map((r) => r.program_id).filter((id) => !prev.includes(id)),
      ]);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // ── Badge helper ───────────────────────────────────────────────────────────

  const coverageBadgeColor = (coverage: string): string =>
    COVERAGE_BADGE_COLOR[coverage] || "bg-gray-100 text-gray-600";

  // ── Return ─────────────────────────────────────────────────────────────────

  return {
    // Data
    list,
    loading,
    filtered,
    pageData,
    // Form
    showForm,
    setShowForm,
    editData,
    form,
    setForm,
    openAdd,
    openEdit,
    handleSubmit,
    // Delete
    deleteTarget,
    setDeleteTarget,
    handleDelete,
    // Alert
    alert,
    showAlertMsg,
    // Search & Filter
    search,
    filterCoverage,
    showFilter,
    setShowFilter,
    handleSearchChange,
    handleFilterChange,
    resetFilter,
    // Actions menu
    showActionsMenu,
    setShowActionsMenu,
    actionsRef,
    // Row menu
    openRowMenu,
    setOpenRowMenu,
    rowMenuRef,
    // Pagination
    currentPage,
    setCurrentPage,
    totalPages,
    safePage,
    getPageNumbers,
    // Select
    selectedIds,
    allSelected,
    toggleSelectAll,
    toggleSelect,
    // Helpers
    coverageBadgeColor,
    goToPlan,
  };
}
