export const ADDRESS_TYPE_OPTIONS = [
  { value: "KANTOR", label: "Kantor" },
  { value: "RUMAH", label: "Rumah" },
];

export const TELFAX_TYPE_OPTIONS = [
  { value: "TELP", label: "Telepon" },
  { value: "FAX", label: "Fax" },
];

export interface PolicyList {
  payor_id: string;
  policy_no: string;
  payor_name: string;
  start_date: string;
  end_date: string;
}
