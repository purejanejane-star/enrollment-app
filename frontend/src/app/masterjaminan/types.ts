export const COVERAGE_OPTIONS = [
  { value: "Inpatient", label: "Inpatient (IP)" },
  { value: "Outpatient", label: "Outpatient (OP)" },
  { value: "Maternity", label: "Maternity (MA)" },
  { value: "Glasses", label: "Glasses (GL)" },
  { value: "Dental", label: "Dental (DE)" },
  { value: "Special Care", label: "Special Care (SC)" },
];

export const PER_PAGE = 10;

export type AlertState = {
  type: "success" | "error";
  msg: string;
} | null;

export type FormData = {
  program_id: string;
  payor_id: string;
  coverage: string;
  program_name: string;
};

export const EMPTY_FORM: FormData = {
  program_id: "",
  payor_id: "",
  coverage: "",
  program_name: "",
};

export const COVERAGE_BADGE_COLOR: Record<string, string> = {
  Inpatient: "bg-blue-50 text-blue-700",
  Outpatient: "bg-green-50 text-green-700",
  Maternity: "bg-pink-50 text-pink-700",
  Glasses: "bg-purple-50 text-purple-700",
  Dental: "bg-yellow-50 text-yellow-700",
  "Special Care": "bg-orange-50 text-orange-700",
};
