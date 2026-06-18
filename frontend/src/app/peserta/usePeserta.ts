"use client";

import { useState, useEffect, useRef } from "react";
import api from "@/lib/api";
import {
  PER_PAGE,
  AlertState,
  PesertaKeluargaRow,
  PesertaUtamaForm,
  AnggotaForm,
  EMPTY_UTAMA,
  EMPTY_ANGGOTA,
  EMPTY_COVERAGE,
  TabForm,
  TabAnggota,
} from "./types";

export function usePeserta() {
  // ── Data ───────────────────────────────────────────────────────────────────
  const [list, setList] = useState<PesertaKeluargaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  // ── Form ───────────────────────────────────────────────────────────────────
  const [showForm, setShowForm] = useState(false);
  const [formUtama, setFormUtama] = useState<PesertaUtamaForm>(EMPTY_UTAMA);
  const [formAnggota, setFormAnggota] = useState<AnggotaForm[]>([]);
  const [activeTab, setActiveTab] = useState<TabForm>("dataUmum");
  const [activeTabAnggota, setActiveTabAnggota] = useState<
    Record<number, TabAnggota>
  >({});

  // ── Alert ──────────────────────────────────────────────────────────────────
  const [alert, setAlert] = useState<AlertState>(null);

  // ── Delete ─────────────────────────────────────────────────────────────────
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);

  // ── Toolbar ────────────────────────────────────────────────────────────────
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPayor, setFilterPayor] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [openRowMenu, setOpenRowMenu] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  // ── Refs ───────────────────────────────────────────────────────────────────
  const actionsRef = useRef<HTMLDivElement>(null);
  const rowMenuRef = useRef<HTMLDivElement>(null);

  // ── API ────────────────────────────────────────────────────────────────────

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append("keyword", search);
      if (filterStatus) params.append("status_aktif", filterStatus);
      if (filterPayor) params.append("payor_id", filterPayor);
      params.append("page", String(currentPage));
      params.append("limit", String(PER_PAGE));

      const res = await api.get(`/peserta?${params.toString()}`);
      setList(res.data.data || []);
      setTotal(res.data.total || 0);
    } catch {
      showAlertMsg("error", "Gagal memuat data peserta");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentPage, filterStatus, filterPayor]);

  const handleSubmit = async () => {
    try {
      await api.post("/peserta", {
        utama: formUtama,
        anggota: formAnggota,
      });
      showAlertMsg("success", "Data peserta berhasil disimpan");
      setShowForm(false);
      fetchData();
    } catch {
      showAlertMsg("error", "Gagal menyimpan data peserta");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/peserta/${deleteTarget}`);
      showAlertMsg("success", "Peserta berhasil dinonaktifkan");
      setDeleteTarget(null);
      fetchData();
    } catch {
      showAlertMsg("error", "Gagal menonaktifkan peserta");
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
    setFormUtama(EMPTY_UTAMA);
    setFormAnggota([]);
    setActiveTab("dataUmum");
    setActiveTabAnggota({});
    setShowForm(true);
  };

  const tambahAnggota = () => {
    const idx = formAnggota.length;
    setFormAnggota((prev) => [...prev, { ...EMPTY_ANGGOTA }]);
    setActiveTabAnggota((prev) => ({ ...prev, [idx]: "dataUmum" }));
  };

  const hapusAnggota = (idx: number) => {
    setFormAnggota((prev) => prev.filter((_, i) => i !== idx));
    setActiveTabAnggota((prev) => {
      const next = { ...prev };
      delete next[idx];
      return next;
    });
  };

  const updateAnggota = (idx: number, data: Partial<AnggotaForm>) => {
    setFormAnggota((prev) =>
      prev.map((a, i) => (i === idx ? { ...a, ...data } : a))
    );
  };

  // Coverage peserta utama
  const addCoverageUtama = () => {
    setFormUtama((prev) => ({
      ...prev,
      coverages: [...prev.coverages, { ...EMPTY_COVERAGE }],
    }));
  };

  const removeCoverageUtama = (idx: number) => {
    setFormUtama((prev) => ({
      ...prev,
      coverages: prev.coverages.filter((_, i) => i !== idx),
    }));
  };

  const updateCoverageUtama = (idx: number, data: object) => {
    setFormUtama((prev) => ({
      ...prev,
      coverages: prev.coverages.map((c, i) =>
        i === idx ? { ...c, ...data } : c
      ),
    }));
  };

  // Coverage anggota
  const addCoverageAnggota = (anggotaIdx: number) => {
    setFormAnggota((prev) =>
      prev.map((a, i) =>
        i === anggotaIdx
          ? { ...a, coverages: [...a.coverages, { ...EMPTY_COVERAGE }] }
          : a
      )
    );
  };

  const removeCoverageAnggota = (anggotaIdx: number, covIdx: number) => {
    setFormAnggota((prev) =>
      prev.map((a, i) =>
        i === anggotaIdx
          ? { ...a, coverages: a.coverages.filter((_, ci) => ci !== covIdx) }
          : a
      )
    );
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

  // ── Search ─────────────────────────────────────────────────────────────────

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setCurrentPage(1);
  };

  const handleFilterChange = (key: "status" | "payor", val: string) => {
    if (key === "status") setFilterStatus(val);
    if (key === "payor") setFilterPayor(val);
    setCurrentPage(1);
  };

  const resetFilter = () => {
    setSearch("");
    setFilterStatus("");
    setFilterPayor("");
    setCurrentPage(1);
  };

  // ── Pagination ─────────────────────────────────────────────────────────────

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  const getPageNumbers = (): (number | "...")[] => {
    const pages: (number | "...")[] = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
        pages.push(i);
      } else if (Math.abs(i - currentPage) === 2) {
        pages.push("...");
      }
    }
    return pages.filter((v, i, arr) => !(v === "..." && arr[i - 1] === "..."));
  };

  // ── Select ─────────────────────────────────────────────────────────────────

  const allSelected =
    list.length > 0 &&
    list.every((r) => selectedIds.includes(r.utama.peserta_id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds((prev) =>
        prev.filter((id) => !list.map((r) => r.utama.peserta_id).includes(id))
      );
    } else {
      setSelectedIds((prev) => [
        ...prev,
        ...list
          .map((r) => r.utama.peserta_id)
          .filter((id) => !prev.includes(id)),
      ]);
    }
  };

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // ── Return ─────────────────────────────────────────────────────────────────

  return {
    // Data
    list,
    loading,
    total,
    // Form
    showForm,
    setShowForm,
    formUtama,
    setFormUtama,
    formAnggota,
    activeTab,
    setActiveTab,
    activeTabAnggota,
    setActiveTabAnggota,
    openAdd,
    tambahAnggota,
    hapusAnggota,
    updateAnggota,
    addCoverageUtama,
    removeCoverageUtama,
    updateCoverageUtama,
    addCoverageAnggota,
    removeCoverageAnggota,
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
    filterStatus,
    filterPayor,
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
    getPageNumbers,
    // Select
    selectedIds,
    allSelected,
    toggleSelectAll,
    toggleSelect,
  };
}
