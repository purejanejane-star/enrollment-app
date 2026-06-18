"use client";

import { usePeserta } from "./usePeserta";
import PesertaToolbar from "./PesertaToolbar";
import PesertaTable from "./PesertaTable";
import { FormModal, DeleteModal } from "./PesertaModal";

export default function PesertaPage() {
  const hook = usePeserta();

  return (
    <div className="page-container">
      {/* Alert */}
      {hook.alert && (
        <div className={`alert alert-${hook.alert.type}`}>{hook.alert.msg}</div>
      )}

      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Registrasi Peserta</h1>
      </div>

      {/* Card */}
      <div className="card" style={{ padding: "0" }}>
        <PesertaToolbar
          search={hook.search}
          onSearchChange={hook.handleSearchChange}
          onAdd={hook.openAdd}
          actionsRef={hook.actionsRef}
          showActionsMenu={hook.showActionsMenu}
          setShowActionsMenu={hook.setShowActionsMenu}
          selectedCount={hook.selectedIds.length}
          onBulkDelete={() => {
            hook.setShowActionsMenu(false);
            if (hook.selectedIds.length === 0) {
              hook.showAlertMsg(
                "error",
                "Pilih minimal 1 peserta terlebih dahulu"
              );
              return;
            }
            hook.showAlertMsg(
              "error",
              "Fitur hapus massal belum diimplementasikan"
            );
          }}
          showFilter={hook.showFilter}
          setShowFilter={hook.setShowFilter}
          filterStatus={hook.filterStatus}
          filterPayor={hook.filterPayor}
          onFilterChange={hook.handleFilterChange}
          onResetFilter={hook.resetFilter}
        />

        <PesertaTable
          loading={hook.loading}
          list={hook.list}
          total={hook.total}
          allSelected={hook.allSelected}
          selectedIds={hook.selectedIds}
          toggleSelectAll={hook.toggleSelectAll}
          toggleSelect={hook.toggleSelect}
          rowMenuRef={hook.rowMenuRef}
          openRowMenu={hook.openRowMenu}
          setOpenRowMenu={hook.setOpenRowMenu}
          onDelete={hook.setDeleteTarget}
          currentPage={hook.currentPage}
          totalPages={hook.totalPages}
          getPageNumbers={hook.getPageNumbers}
          setCurrentPage={hook.setCurrentPage}
        />
      </div>

      {/* Modals */}
      <FormModal
        show={hook.showForm}
        formUtama={hook.formUtama}
        setFormUtama={hook.setFormUtama}
        formAnggota={hook.formAnggota}
        activeTab={hook.activeTab}
        setActiveTab={hook.setActiveTab}
        activeTabAnggota={hook.activeTabAnggota}
        setActiveTabAnggota={hook.setActiveTabAnggota}
        tambahAnggota={hook.tambahAnggota}
        hapusAnggota={hook.hapusAnggota}
        updateAnggota={hook.updateAnggota}
        addCoverageUtama={hook.addCoverageUtama}
        removeCoverageUtama={hook.removeCoverageUtama}
        updateCoverageUtama={hook.updateCoverageUtama}
        addCoverageAnggota={hook.addCoverageAnggota}
        removeCoverageAnggota={hook.removeCoverageAnggota}
        onClose={() => hook.setShowForm(false)}
        onSubmit={hook.handleSubmit}
      />

      <DeleteModal
        deleteTarget={hook.deleteTarget}
        onClose={() => hook.setDeleteTarget(null)}
        onConfirm={hook.handleDelete}
      />
    </div>
  );
}
