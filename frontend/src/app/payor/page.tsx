"use client";

import { useEffect, useState } from "react";
import { useReducer } from "react";

import PayorTable from "./PayorTable";
import PayorFormModal from "./PayorFormModal";
import { PolicyList } from "./types";
import PayorDetailModal from "./PayorDetailModal";
import PayorDeleteModal from "./PayorDeleteModal";
import useToast from "../../hooks/useToast";
import { payorFormReducer, initialForm } from "../../reducer/payorFormReducer";

import {
  getPayors,
  createPayor,
  deletePayor,
  getPayorById,
  updatePayor,
} from "./payorService";

export default function PayorPage() {
  const initialForm = {
    payor_id: "",
    policy_no: "",
    payor_name: "",
    start_date: "",
    end_date: "",
    addresses: [
      {
        payor_id: "",
        address_type: "",
        address: "",
      },
    ],
    telfaxes: [
      {
        payor_id: "",
        telfax_type: "",
        telfax_value: "",
      },
    ],
  };

  const [form, dispatch] = useReducer(payorFormReducer, initialForm);

  const handleCloseModal = () => {
    resetForm();

    resetErrors();

    setIsEdit(false);

    setSelectedPayorId("");

    setShowForm(false);
  };

  const resetForm = () => {
    dispatch({
      type: "RESET_FORM",
    });
  };

  const [loading, setLoading] = useState(false);

  const [payors, setPayors] = useState<PolicyList[]>([]);

  const [currentPage, setCurrentPage] = useState(1);

  const [limit] = useState(5);

  const [totalData, setTotalData] = useState(0);

  const totalPages = Math.ceil(totalData / limit);

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const [showForm, setShowForm] = useState(false);

  const fetchPayors = async () => {
    setLoading(true);

    try {
      const result = await getPayors(currentPage, limit);

      setPayors(result.data);

      setTotalData(result.total);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayors();
  }, [currentPage]);

  const validateForm = () => {
    let newErrors: any = {};

    // PAYOR ID
    if (!form.payor_id.trim()) {
      newErrors.payor_id = "Payor ID wajib diisi";
    }

    if (form.payor_id.includes(" ")) {
      newErrors.payor_id = "Payor ID tidak boleh mengandung spasi";
    }

    // POLICY NO
    if (!form.policy_no.trim()) {
      newErrors.policy_no = "Policy No wajib diisi";
    }

    // PAYOR NAME
    if (!form.payor_name.trim()) {
      newErrors.payor_name = "Nama Payor wajib diisi";
    }

    // START DATE
    if (!form.start_date) {
      newErrors.start_date = "Start Date wajib diisi";
    }

    // END DATE
    if (!form.end_date) {
      newErrors.end_date = "End Date wajib diisi";
    }

    // VALIDASI TANGGAL
    if (form.start_date && form.end_date && form.start_date > form.end_date) {
      newErrors.end_date = "End Date tidak boleh lebih kecil dari Start Date";
    }

    (form.contacts || []).forEach((contact: any, i: number) => {
      if (!contact.address_type) {
        newErrors[`address_type_${i}`] = "Wajib pilih tipe alamat";
      }

      if (!contact.address) {
        newErrors[`address_${i}`] = "Alamat wajib diisi";
      }

      if (!contact.telfax_type) {
        newErrors[`telfax_type_${i}`] = "Wajib pilih tipe kontak";
      }

      if (!contact.telfax_value) {
        newErrors[`telfax_${i}`] = "Nomor wajib diisi";
      }

      const phoneRegex = /^[+]?[0-9]{8,15}$/;

      if (contact.telfax_value && !phoneRegex.test(contact.telfax_value)) {
        newErrors[`telfax_${i}`] = "Format nomor telepon tidak valid";
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const clearError = (field: string) => {
    setErrors((prev: any) => ({
      ...prev,
      [field]: "",
    }));
  };

  {
    /* Logic Button Simpan dan Update  */
  }

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validateForm();

    if (!isValid) return;

    try {
      setSubmitting(true);

      if (isEdit) {
        await updatePayor(selectedPayorId, form);

        showToast("Data registrasi payor berhasil diupdate", "success");
      } else {
        await createPayor(form);

        console.log(form);

        showToast("Data registrasi payor berhasil disimpan", "success");
      }

      setShowForm(false);

      fetchPayors();
    } catch (err: any) {
      showToast(err?.response?.data?.message || "Terjadi kesalahan", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const { showToast } = useToast();

  {
    /* Error */
  }

  const [errors, setErrors] = useState<any>({});

  const resetErrors = () => {
    setErrors({});
  };

  {
    /* Search */
  }

  const [search, setSearch] = useState("");

  const filteredPayors = payors.filter((p) => {
    const keyword = search.toLowerCase();

    return (
      p.payor_id?.toLowerCase().includes(keyword) ||
      p.payor_name?.toLowerCase().includes(keyword)
    );
  });

  {
    /* Button View */
  }

  const [selectedPayor, setSelectedPayor] = useState<any>(null);

  const [showDetail, setShowDetail] = useState(false);

  const handleDetail = async (id: string) => {
    try {
      const data = await getPayorById(id);

      setSelectedPayor(data);

      setShowDetail(true);
    } catch (err) {
      console.error(err);
    }
  };

  {
    /* Button Delete */
  }

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [selectedDelete, setSelectedDelete] = useState<any>(null);

  const handleDeleteClick = (payor: any) => {
    setSelectedDelete(payor);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedDelete) return;

    await deletePayor(selectedDelete.payor_id);

    setShowDeleteModal(false);
    setSelectedDelete(null);

    fetchPayors();
  };

  {
    /* Button Edit */
  }

  const [isEdit, setIsEdit] = useState(false);

  const [selectedPayorId, setSelectedPayorId] = useState("");

  const handleEdit = async (id: string) => {
    try {
      const data = await getPayorById(id);

      dispatch({
        type: "SET_FORM",
        payload: {
          payor_id: data.policy.payor_id,
          policy_no: data.policy.policy_no,
          payor_name: data.policy.payor_name,
          start_date: data.policy.start_date?.slice(0, 10),
          end_date: data.policy.end_date?.slice(0, 10),

          contacts: (data.addresses || []).map((addr: any, index: number) => ({
            address_type: addr.address_type || "",
            address: addr.address || "",

            telfax_type: data.telfaxes?.[index]?.telfax_type || "",

            telfax_value: data.telfaxes?.[index]?.telfax_value || "",
          })),
        },
      });

      setSelectedPayorId(id);

      setIsEdit(true);

      setShowForm(true);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Registrasi Payor</h1>

        <button
          className="btn-primary"
          onClick={() => {
            resetForm();
            resetErrors();
            setShowForm(true);
          }}
        >
          + Tambah Payor
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="mb-5 flex items-center justify-between">
        <div className="relative w-full max-w-md">
          {/* ICON */}
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* INPUT */}
          <input
            type="text"
            placeholder="Cari Payor ID atau Nama Payor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="
        w-full
        rounded-xl
        border border-gray-200
        bg-white
        py-2.5
        pl-10
        pr-4
        text-sm
        text-gray-700
        shadow-sm
        outline-none
        transition
        focus:border-sky-400
        focus:ring-4
        focus:ring-sky-100
      "
          />
        </div>
      </div>

      <PayorTable
        data={filteredPayors}
        loading={loading}
        onDetail={handleDetail}
        onDelete={handleDeleteClick}
        onEdit={handleEdit}
      />

      <div className="flex justify-end mt-5">
        <div
          className="
      flex items-center gap-1
      bg-white
      px-2 py-2
      rounded-2xl
      shadow-sm
    "
        >
          {/* PREVIOUS */}
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            className="
        px-3 py-1.5
        text-sm
        text-gray-500
        rounded-xl
        hover:bg-gray-100
        transition
        cursor-pointer
      "
          >
            Previous
          </button>

          {/* PAGE NUMBERS */}
          {pages.map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`
          w-8 h-8
          text-sm
          rounded-xl
          transition-all
          duration-200
          ${
            currentPage === page
              ? "bg-blue-800 text-white shadow-sm"
              : "text-gray-600 hover:bg-gray-100"
          }
        `}
            >
              {page}
            </button>
          ))}

          {/* NEXT */}
          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            className="
        px-3 py-1.5
        text-sm
        text-gray-500
        rounded-xl
        hover:bg-gray-100
        transition
        cursor-pointer
      "
          >
            Next
          </button>
        </div>
      </div>

      <PayorFormModal
        open={showForm}
        onClose={handleCloseModal}
        form={form}
        dispatch={dispatch}
        onSubmit={handleSubmit}
        isEdit={isEdit}
        errors={errors}
        clearError={clearError}
        submitting={submitting}
      />

      <PayorDetailModal
        open={showDetail}
        onClose={() => setShowDetail(false)}
        data={selectedPayor}
      />

      <PayorDeleteModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        payorName={selectedDelete?.payor_name}
      />
    </div>
  );
}
