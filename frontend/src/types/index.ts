export interface PolicyList {
  payor_id: string;
  policy_no: string;
  payor_name: string;
  start_date: string;
  end_date: string;
}

export interface AddressList {
  payor_id: string;
  address_type: string;
  address: string;
}

export interface TelfaxList {
  payor_id: string;
  telfax_type: string;
  telfax_value: string;
}

export interface PayorDetail {
  policy: PolicyList;
  addresses: AddressList[];
  telfaxes: TelfaxList[];
}

export interface PayorRequest {
  payor_id: string;
  policy_no: string;
  payor_name: string;
  start_date: string;
  end_date: string;
  addresses: AddressList[];
  telfaxes: TelfaxList[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface MasterJaminan {
  program_id: string;
  payor_id: string;
  coverage: string;
  program_name: string;
}

export interface Plan {
  plan_code: string;
  program_id: string;
  payor_id: string;
  coverage: string;
  year_limit: string;
  plan_name: string;
  plan_desc: string;
  plan_type: string;
}

export interface Benefit {
  benefit_id: string;
  payor_id: string;
  coverage: string;
  plan_code: string;
  benefit_name: string;
  description: string;
  limit: string;
  benefit_status: string;
  program_id: string;
}
