import api from "@/lib/api";

{
  /* Tampilan di Tabel */
}
export const getPayors = async (page: number, limit: number) => {
  const res = await api.get(`/payor?page=${page}&limit=${limit}`);

  return {
    data: res.data.data.data || [],
    total: res.data.data.total || 0,
  };
};

{
  /* Button View */
}
export const getPayorById = async (id: string) => {
  const res = await api.get(`/payor/${id}`);

  return res.data.data;
};

{
  /* Button Edit */
}
export const updatePayor = async (id: string, payload: any) => {
  const res = await api.put(`/payor/${id}`, payload);

  return res.data;
};

export const getPayorDetail = async (id: string) => {
  const res = await api.get(`/payor/${id}`);
  return res.data.data;
};

export const createPayor = async (data: any) => {
  return api.post("/payor", data);
};

export const deletePayor = async (id: string) => {
  return api.delete(`/payor/${id}`);
};
