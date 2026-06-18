"use client";

import {
  PesertaUtamaForm,
  AnggotaForm,
  TabForm,
  TabAnggota,
  RELASI_OPTIONS,
  JENIS_KELAMIN_OPTIONS,
  STATUS_KAWIN_OPTIONS,
  CoverageForm,
} from "./types";

// ── Shared: Tab bar ──────────────────────────────────────────────────────────

function TabBar({
  tabs,
  active,
  onChange,
}: {
  tabs: { key: string; label: string }[];
  active: string;
  onChange: (key: string) => void;
}) {
  return (
    <div
      className="flex"
      style={{ borderBottom: "1px solid #e5e7eb", marginBottom: "16px" }}
    >
      {tabs.map((t) => (
        <button
          key={t.key}
          onClick={() => onChange(t.key)}
          style={{
            padding: "8px 16px",
            fontSize: "13px",
            fontWeight: active === t.key ? 500 : 400,
            color: active === t.key ? "#1d4ed8" : "#6b7280",
            background: "none",
            border: "none",
            borderBottom:
              active === t.key ? "2px solid #1d4ed8" : "2px solid transparent",
            cursor: "pointer",
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ── Shared: Field input ──────────────────────────────────────────────────────

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
      <label style={{ fontSize: "12px", color: "#6b7280" }}>{label}</label>
      {children}
    </div>
  );
}

const inputStyle = {
  height: "34px",
  borderRadius: "8px",
  border: "1px solid #e5e7eb",
  padding: "0 10px",
  fontSize: "13px",
  width: "100%",
};

const grid3: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: "10px",
  marginBottom: "12px",
};

const grid2: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "10px",
  marginBottom: "12px",
};

// ── Tab: Data Umum ───────────────────────────────────────────────────────────

function TabDataUmum({
  form,
  onChange,
  isAnggota = false,
  employeeNameAuto = "",
}: {
  form: PesertaUtamaForm | AnggotaForm;
  onChange: (data: object) => void;
  isAnggota?: boolean;
  employeeNameAuto?: string;
}) {
  const f = form as PesertaUtamaForm;

  return (
    <div>
      {/* Identitas */}
      <p
        style={{
          fontSize: "11px",
          fontWeight: 500,
          color: "#9ca3af",
          textTransform: "uppercase",
          marginBottom: "8px",
        }}
      >
        Identitas
      </p>
      <div style={grid3}>
        <Field label="Nama *">
          <input
            style={inputStyle}
            value={form.nama}
            onChange={(e) => onChange({ nama: e.target.value })}
            placeholder="Nama lengkap"
          />
        </Field>
        <Field label="No. Kartu">
          <input
            style={inputStyle}
            value={form.no_kartu}
            onChange={(e) => onChange({ no_kartu: e.target.value })}
          />
        </Field>
        <Field label="NIK">
          <input
            style={inputStyle}
            value={form.nik}
            onChange={(e) => onChange({ nik: e.target.value })}
            placeholder="16 digit"
          />
        </Field>
        <Field label="No. Passport">
          <input
            style={inputStyle}
            value={form.no_passport}
            onChange={(e) => onChange({ no_passport: e.target.value })}
          />
        </Field>
        <Field label="No. BPJS Kesehatan">
          <input
            style={inputStyle}
            value={form.no_bpjs_kesehatan}
            onChange={(e) => onChange({ no_bpjs_kesehatan: e.target.value })}
          />
        </Field>
        <Field label="ID Card">
          <input
            style={inputStyle}
            value={form.id_card}
            onChange={(e) => onChange({ id_card: e.target.value })}
          />
        </Field>
      </div>

      {/* Data diri */}
      <p
        style={{
          fontSize: "11px",
          fontWeight: 500,
          color: "#9ca3af",
          textTransform: "uppercase",
          marginBottom: "8px",
        }}
      >
        Data Diri
      </p>
      <div style={grid3}>
        <Field label="Tanggal Lahir *">
          <input
            type="date"
            style={inputStyle}
            value={form.tgl_lahir}
            onChange={(e) => onChange({ tgl_lahir: e.target.value })}
          />
        </Field>
        <Field label="Usia">
          <input
            style={{
              ...inputStyle,
              background: "#f9fafb",
              color: "#9ca3af",
              fontStyle: "italic",
            }}
            value={
              form.tgl_lahir
                ? `${
                    new Date().getFullYear() -
                    new Date(form.tgl_lahir).getFullYear()
                  } tahun`
                : ""
            }
            readOnly
            placeholder="Otomatis dari tgl lahir"
          />
        </Field>
        <Field label="Jenis Kelamin *">
          <select
            style={inputStyle}
            value={form.jenis_kelamin}
            onChange={(e) => onChange({ jenis_kelamin: e.target.value })}
          >
            <option value="">Pilih</option>
            {JENIS_KELAMIN_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Status Kawin">
          <select
            style={inputStyle}
            value={form.status_kawin}
            onChange={(e) => onChange({ status_kawin: e.target.value })}
          >
            <option value="">Pilih</option>
            {STATUS_KAWIN_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Hubungan">
          <input
            style={{
              ...inputStyle,
              background: "#f9fafb",
              color: "#9ca3af",
              fontStyle: "italic",
            }}
            value={
              isAnggota
                ? (form as AnggotaForm).relasi === "istri"
                  ? "Istri"
                  : "Anak"
                : "Tertanggung Utama"
            }
            readOnly
          />
        </Field>
      </div>

      {/* Kontak */}
      <p
        style={{
          fontSize: "11px",
          fontWeight: 500,
          color: "#9ca3af",
          textTransform: "uppercase",
          marginBottom: "8px",
        }}
      >
        Kontak
      </p>
      <div style={grid3}>
        <Field label="Mobile Phone">
          <input
            style={inputStyle}
            value={form.mobile_phone}
            onChange={(e) => onChange({ mobile_phone: e.target.value })}
          />
        </Field>
        <Field label="Email">
          <input
            type="email"
            style={inputStyle}
            value={form.email}
            onChange={(e) => onChange({ email: e.target.value })}
          />
        </Field>
        <Field label="Alamat">
          <input
            style={inputStyle}
            value={form.alamat}
            onChange={(e) => onChange({ alamat: e.target.value })}
          />
        </Field>
      </div>

      {/* Kepegawaian */}
      <p
        style={{
          fontSize: "11px",
          fontWeight: 500,
          color: "#9ca3af",
          textTransform: "uppercase",
          marginBottom: "8px",
        }}
      >
        Kepegawaian
      </p>
      <div style={grid3}>
        <Field label={isAnggota ? "Employee Name (Otomatis)" : "Employee Name"}>
          <input
            style={
              isAnggota
                ? {
                    ...inputStyle,
                    background: "#f9fafb",
                    color: "#6b7280",
                    fontStyle: "italic",
                  }
                : inputStyle
            }
            value={isAnggota ? employeeNameAuto : f.employee_name}
            onChange={
              isAnggota
                ? undefined
                : (e) => onChange({ employee_name: e.target.value })
            }
            readOnly={isAnggota}
            placeholder={isAnggota ? "Otomatis dari relasi" : ""}
          />
        </Field>
        <Field label="Pekerjaan">
          <input
            style={inputStyle}
            value={form.pekerjaan}
            onChange={(e) => onChange({ pekerjaan: e.target.value })}
          />
        </Field>
        {!isAnggota && (
          <>
            <Field label="NPWP">
              <input
                style={inputStyle}
                value={f.npwp}
                onChange={(e) => onChange({ npwp: e.target.value })}
              />
            </Field>
            <Field label="Nama Divisi">
              <input
                style={inputStyle}
                value={f.nama_divisi}
                onChange={(e) => onChange({ nama_divisi: e.target.value })}
              />
            </Field>
            <Field label="Division Code">
              <input
                style={inputStyle}
                value={f.division_code}
                onChange={(e) => onChange({ division_code: e.target.value })}
              />
            </Field>
          </>
        )}
        <Field label="Tgl Efektif *">
          <input
            type="date"
            style={inputStyle}
            value={form.tgl_efektif}
            onChange={(e) => onChange({ tgl_efektif: e.target.value })}
          />
        </Field>
      </div>
    </div>
  );
}

// ── Tab: Bank (hanya peserta utama) ─────────────────────────────────────────

function TabBank({
  form,
  onChange,
}: {
  form: PesertaUtamaForm;
  onChange: (data: object) => void;
}) {
  const b = form.bank;
  const set = (data: object) => onChange({ bank: { ...b, ...data } });

  return (
    <div>
      <div style={grid3}>
        <Field label="Nama Bank *">
          <input
            style={inputStyle}
            value={b.nama_bank}
            onChange={(e) => set({ nama_bank: e.target.value })}
          />
        </Field>
        <Field label="Kode Bank">
          <input
            style={inputStyle}
            value={b.kode_bank}
            onChange={(e) => set({ kode_bank: e.target.value })}
          />
        </Field>
        <Field label="Nama Rekening *">
          <input
            style={inputStyle}
            value={b.nama_rekening}
            onChange={(e) => set({ nama_rekening: e.target.value })}
          />
        </Field>
        <Field label="No. Rekening *">
          <input
            style={inputStyle}
            value={b.no_rekening}
            onChange={(e) => set({ no_rekening: e.target.value })}
          />
        </Field>
        <Field label="Tanggal Masuk">
          <input
            type="date"
            style={inputStyle}
            value={b.tgl_masuk}
            onChange={(e) => set({ tgl_masuk: e.target.value })}
          />
        </Field>
        <Field label="Effective Date *">
          <input
            type="date"
            style={inputStyle}
            value={b.effective_date}
            onChange={(e) => set({ effective_date: e.target.value })}
          />
        </Field>
        <Field label="Status VIP">
          <select
            style={inputStyle}
            value={b.status_vip}
            onChange={(e) => set({ status_vip: e.target.value })}
          >
            <option value="N">Tidak</option>
            <option value="Y">Ya</option>
          </select>
        </Field>
      </div>
    </div>
  );
}

// ── Tab: Coverage ────────────────────────────────────────────────────────────

function TabCoverage({
  coverages,
  onAdd,
  onRemove,
  onUpdate,
}: {
  coverages: CoverageForm[];
  onAdd: () => void;
  onRemove: (idx: number) => void;
  onUpdate: (idx: number, data: object) => void;
}) {
  return (
    <div>
      {coverages.length === 0 && (
        <p style={{ fontSize: "13px", color: "#9ca3af", marginBottom: "12px" }}>
          Belum ada coverage. Klik tombol di bawah untuk menambah.
        </p>
      )}
      {coverages.map((cov, idx) => (
        <div
          key={idx}
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "10px",
            background: "#fafafa",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <span
              style={{ fontSize: "12px", fontWeight: 500, color: "#374151" }}
            >
              Coverage {idx + 1}
            </span>
            <button
              onClick={() => onRemove(idx)}
              style={{
                fontSize: "12px",
                color: "#ef4444",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              Hapus
            </button>
          </div>
          <div style={grid3}>
            <Field label="Plan Code *">
              <input
                style={inputStyle}
                value={cov.plan_code}
                onChange={(e) => onUpdate(idx, { plan_code: e.target.value })}
              />
            </Field>
            <Field label="Program ID *">
              <input
                style={inputStyle}
                value={cov.program_id}
                onChange={(e) => onUpdate(idx, { program_id: e.target.value })}
              />
            </Field>
            <Field label="Golongan Gaji">
              <input
                style={inputStyle}
                value={cov.golongan_gaji}
                onChange={(e) =>
                  onUpdate(idx, { golongan_gaji: e.target.value })
                }
              />
            </Field>
            <Field label="Original Category">
              <input
                style={inputStyle}
                value={cov.original_category}
                onChange={(e) =>
                  onUpdate(idx, { original_category: e.target.value })
                }
              />
            </Field>
            <Field label="Plan Limit">
              <input
                type="number"
                style={inputStyle}
                value={cov.plan_limit}
                onChange={(e) =>
                  onUpdate(idx, { plan_limit: Number(e.target.value) })
                }
              />
            </Field>
            <Field label="Limit Keluarga">
              <input
                type="number"
                style={inputStyle}
                value={cov.limit_keluarga}
                onChange={(e) =>
                  onUpdate(idx, { limit_keluarga: Number(e.target.value) })
                }
              />
            </Field>
            <Field label="Effective Date *">
              <input
                type="date"
                style={inputStyle}
                value={cov.effective_date}
                onChange={(e) =>
                  onUpdate(idx, { effective_date: e.target.value })
                }
              />
            </Field>
            <Field label="Status VIP">
              <select
                style={inputStyle}
                value={cov.status_vip}
                onChange={(e) => onUpdate(idx, { status_vip: e.target.value })}
              >
                <option value="N">Tidak</option>
                <option value="Y">Ya</option>
              </select>
            </Field>
          </div>
        </div>
      ))}
      <button
        onClick={onAdd}
        style={{
          width: "100%",
          padding: "8px",
          border: "1px dashed #d1d5db",
          borderRadius: "8px",
          fontSize: "13px",
          color: "#6b7280",
          background: "none",
          cursor: "pointer",
        }}
      >
        + Tambah Coverage
      </button>
    </div>
  );
}

// ── FormModal ────────────────────────────────────────────────────────────────

type FormModalProps = {
  show: boolean;
  formUtama: PesertaUtamaForm;
  setFormUtama: (
    f: PesertaUtamaForm | ((prev: PesertaUtamaForm) => PesertaUtamaForm)
  ) => void;
  formAnggota: AnggotaForm[];
  activeTab: TabForm;
  setActiveTab: (t: TabForm) => void;
  activeTabAnggota: Record<number, TabAnggota>;
  setActiveTabAnggota: (
    v:
      | Record<number, TabAnggota>
      | ((prev: Record<number, TabAnggota>) => Record<number, TabAnggota>)
  ) => void;
  tambahAnggota: () => void;
  hapusAnggota: (idx: number) => void;
  updateAnggota: (idx: number, data: Partial<AnggotaForm>) => void;
  addCoverageUtama: () => void;
  removeCoverageUtama: (idx: number) => void;
  updateCoverageUtama: (idx: number, data: object) => void;
  addCoverageAnggota: (anggotaIdx: number) => void;
  removeCoverageAnggota: (anggotaIdx: number, covIdx: number) => void;
  onClose: () => void;
  onSubmit: () => void;
};

export function FormModal({
  show,
  formUtama,
  setFormUtama,
  formAnggota,
  activeTab,
  setActiveTab,
  activeTabAnggota,
  setActiveTabAnggota,
  tambahAnggota,
  hapusAnggota,
  updateAnggota,
  addCoverageUtama,
  removeCoverageUtama,
  updateCoverageUtama,
  addCoverageAnggota,
  removeCoverageAnggota,
  onClose,
  onSubmit,
}: FormModalProps) {
  if (!show) return null;

  const utamaTabs = [
    { key: "dataUmum", label: "Data Umum" },
    { key: "bank", label: "Bank" },
    { key: "coverage", label: "Coverage" },
  ];

  const anggotaTabs = [
    { key: "dataUmum", label: "Data Umum" },
    { key: "coverage", label: "Coverage" },
  ];

  const getEmployeeNameAuto = (relasi: string) => {
    const label = relasi === "istri" ? "Istri" : "Anak";
    return `${label} dari ${formUtama.employee_name || "..."}`;
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        zIndex: 1000,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        overflowY: "auto",
        padding: "24px 16px",
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "12px",
          width: "100%",
          maxWidth: "860px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid #f0f0f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h2 style={{ fontSize: "15px", fontWeight: 600, margin: 0 }}>
              Registrasi Peserta Baru
            </h2>
            <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
              Isi data peserta utama terlebih dahulu
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "20px",
              cursor: "pointer",
              color: "#9ca3af",
            }}
          >
            ×
          </button>
        </div>

        <div style={{ padding: "20px" }}>
          {/* ── Peserta Utama ── */}
          <div
            style={{
              border: "1px solid #e5e7eb",
              borderLeft: "3px solid #1d4ed8",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "12px",
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: 500 }}>
                Peserta Utama
              </span>
              <span
                style={{
                  fontSize: "11px",
                  padding: "2px 8px",
                  borderRadius: "999px",
                  background: "#eff6ff",
                  color: "#1d4ed8",
                }}
              >
                Tertanggung Utama · suffix a
              </span>
            </div>

            <TabBar
              tabs={utamaTabs}
              active={activeTab}
              onChange={(k) => setActiveTab(k as TabForm)}
            />

            {activeTab === "dataUmum" && (
              <TabDataUmum
                form={formUtama}
                onChange={(data) =>
                  setFormUtama((prev) => ({ ...prev, ...data }))
                }
              />
            )}
            {activeTab === "bank" && (
              <TabBank
                form={formUtama}
                onChange={(data) =>
                  setFormUtama((prev) => ({ ...prev, ...data }))
                }
              />
            )}
            {activeTab === "coverage" && (
              <TabCoverage
                coverages={formUtama.coverages}
                onAdd={addCoverageUtama}
                onRemove={removeCoverageUtama}
                onUpdate={updateCoverageUtama}
              />
            )}
          </div>

          {/* ── Anggota Keluarga ── */}
          <div style={{ marginBottom: "12px" }}>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 500,
                marginBottom: "10px",
                color: "#374151",
              }}
            >
              Anggota Keluarga
            </p>

            {formAnggota.map((anggota, idx) => {
              const relasiLabel = anggota.relasi === "istri" ? "Istri" : `Anak`;
              const suffix =
                anggota.relasi === "istri"
                  ? "b"
                  : ["c", "d", "e"][
                      formAnggota.filter(
                        (a, i) => a.relasi === "anak" && i < idx
                      ).length
                    ] || "c";

              return (
                <div
                  key={idx}
                  style={{
                    border: "1px solid #e5e7eb",
                    borderLeft: "3px solid #10b981",
                    borderRadius: "8px",
                    padding: "16px",
                    marginBottom: "12px",
                    background: "#fafafa",
                  }}
                >
                  {/* Header anggota */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "12px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "11px",
                          padding: "2px 8px",
                          borderRadius: "999px",
                          background: "#ecfdf5",
                          color: "#059669",
                        }}
                      >
                        {relasiLabel} · suffix {suffix}
                      </span>
                      <span style={{ fontSize: "13px", fontWeight: 500 }}>
                        Anggota {idx + 1}
                      </span>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <label style={{ fontSize: "12px", color: "#6b7280" }}>
                        Relasi:
                      </label>
                      <select
                        style={{
                          ...inputStyle,
                          width: "120px",
                          height: "28px",
                        }}
                        value={anggota.relasi}
                        onChange={(e) =>
                          updateAnggota(idx, { relasi: e.target.value })
                        }
                      >
                        {RELASI_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => hapusAnggota(idx)}
                        style={{
                          fontSize: "12px",
                          color: "#ef4444",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>

                  {/* Info bank otomatis */}
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#059669",
                      background: "#ecfdf5",
                      borderLeft: "2px solid #10b981",
                      padding: "6px 10px",
                      borderRadius: "4px",
                      marginBottom: "10px",
                    }}
                  >
                    🏦 Data bank mengikuti peserta utama — tidak perlu diisi
                    ulang
                  </div>

                  <TabBar
                    tabs={anggotaTabs}
                    active={activeTabAnggota[idx] || "dataUmum"}
                    onChange={(k) =>
                      setActiveTabAnggota((prev) => ({
                        ...prev,
                        [idx]: k as TabAnggota,
                      }))
                    }
                  />

                  {(activeTabAnggota[idx] || "dataUmum") === "dataUmum" && (
                    <TabDataUmum
                      form={anggota}
                      onChange={(data) =>
                        updateAnggota(idx, data as Partial<AnggotaForm>)
                      }
                      isAnggota
                      employeeNameAuto={getEmployeeNameAuto(anggota.relasi)}
                    />
                  )}
                  {activeTabAnggota[idx] === "coverage" && (
                    <TabCoverage
                      coverages={anggota.coverages}
                      onAdd={() => addCoverageAnggota(idx)}
                      onRemove={(covIdx) => removeCoverageAnggota(idx, covIdx)}
                      onUpdate={(covIdx, data) => {
                        const updated = anggota.coverages.map((c, ci) =>
                          ci === covIdx ? { ...c, ...data } : c
                        );
                        updateAnggota(idx, { coverages: updated });
                      }}
                    />
                  )}
                </div>
              );
            })}

            {/* Tombol tambah anggota */}
            <button
              onClick={tambahAnggota}
              style={{
                width: "100%",
                padding: "10px",
                border: "1px dashed #d1d5db",
                borderRadius: "8px",
                fontSize: "13px",
                color: "#6b7280",
                background: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
              }}
            >
              <span
                style={{
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  background: "#1d4ed8",
                  color: "white",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                }}
              >
                +
              </span>
              Tambah Anggota Keluarga
            </button>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "14px 20px",
            borderTop: "1px solid #f0f0f0",
            display: "flex",
            justifyContent: "flex-end",
            gap: "8px",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "7px 16px",
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              background: "white",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            Batal
          </button>
          <button
            onClick={onSubmit}
            style={{
              padding: "7px 16px",
              borderRadius: "8px",
              border: "none",
              background: "#1d4ed8",
              color: "white",
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Simpan Semua Data
          </button>
        </div>
      </div>
    </div>
  );
}

// ── DeleteModal ──────────────────────────────────────────────────────────────

type DeleteModalProps = {
  deleteTarget: number | null;
  onClose: () => void;
  onConfirm: () => void;
};

export function DeleteModal({
  deleteTarget,
  onClose,
  onConfirm,
}: DeleteModalProps) {
  if (!deleteTarget) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "12px",
          padding: "24px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        }}
      >
        <h3 style={{ fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>
          Nonaktifkan Peserta?
        </h3>
        <p style={{ fontSize: "13px", color: "#6b7280", marginBottom: "20px" }}>
          Peserta akan dinonaktifkan (status berubah menjadi tidak aktif). Data
          tidak akan dihapus permanen.
        </p>
        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "7px 16px",
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              background: "white",
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            style={{
              padding: "7px 16px",
              borderRadius: "8px",
              border: "none",
              background: "#ef4444",
              color: "white",
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Ya, Nonaktifkan
          </button>
        </div>
      </div>
    </div>
  );
}
