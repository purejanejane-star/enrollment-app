"use client";

import { useMasterJaminan } from "./useMasterJaminan";
import MasterJaminanToolbar from "./MasterJaminanToolbar";
import MasterJaminanTable from "./MasterJaminanTable";
import { FormModal, DeleteModal } from "./MasterJaminanModal";

export default function ProgramPage() {
  const hook = useMasterJaminan();

  return (
    <div className="page-container">
      {/* Alert */}
      {hook.alert && (
        <div className={`alert alert-${hook.alert.type}`}>{hook.alert.msg}</div>
      )}

      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title">Registrasi Program Jaminan</h1>
      </div>

      {/* Card */}
      <div className="card" style={{ padding: "0" }}>
        <MasterJaminanToolbar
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
                "Pilih minimal 1 program terlebih dahulu"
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
          filterCoverage={hook.filterCoverage}
          onFilterChange={hook.handleFilterChange}
          onResetFilter={hook.resetFilter}
        />

        <MasterJaminanTable
          loading={hook.loading}
          filtered={hook.filtered}
          pageData={hook.pageData}
          allSelected={hook.allSelected}
          selectedIds={hook.selectedIds}
          toggleSelectAll={hook.toggleSelectAll}
          toggleSelect={hook.toggleSelect}
          coverageBadgeColor={hook.coverageBadgeColor}
          rowMenuRef={hook.rowMenuRef}
          openRowMenu={hook.openRowMenu}
          setOpenRowMenu={hook.setOpenRowMenu}
          onGoToPlan={hook.goToPlan}
          onEdit={hook.openEdit}
          onDelete={hook.setDeleteTarget}
          safePage={hook.safePage}
          totalPages={hook.totalPages}
          getPageNumbers={hook.getPageNumbers}
          setCurrentPage={hook.setCurrentPage}
        />
      </div>

      {/* Modals */}
      <FormModal
        show={hook.showForm}
        editData={hook.editData}
        form={hook.form}
        setForm={hook.setForm}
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
