import { ReactNode } from "react";
// export type ClientType = 'individual' | 'corporate';

export interface ErrorItem {
  message: string;
  status: string;
  error: {
    code?: string;
    field?: unknown;
    message?: string;
  };
}

export interface LoginResponse {
  refresh: string;
  access: string;
  access_token_expiry: string;
  refresh_token_expiry: string;
}

export interface TelecomData {
  id: number;
  name: string;
  commission: string;
  plans: {
    id: number;
    name: string;
    price: number;
  }[];
}

export interface TelecomDataFiltered {
  id: number;
  name: string;
  commission?: string;
}

export interface TelecomAirtime {
  id: number;
  name: string;
  commission: string;
}

export interface TelecomCable {
  id: number;
  name: string;
  commission: string;
  plans: {
    id: number;
    name: string;
    price: number;
  }[];
}

export interface BuyDataPlan {
  plan_id: number;
  phone_number: string;
}

export interface BuyAirtime {
  network_id: number;
  amount: number;
  phone_number: string;
}

export interface BuyCable {
  plan_id: number;
  amount: number;
  smartcard_number: string;
  reference?: string;
}

export interface VerifyElectricity {
  "service_id":number | null | undefined;
  "meter_number":string;
  "meter_type": string;
}

export interface VerifyCable {
  "plan_id": string;
  "smartcard_number":string;
}

export interface AllServices {
  description: string;
  logo: React.JSX.Element;
  id: number;
  name: string;
  commission: string;
}[]

export interface DataOptions {
  id : number;
  name: string;
  price: number;
}

export interface BuyElecticity{
  service_id:number;
  meter_number:string;
  meter_type:string;
  amount:number;
  reference:string;
}

export interface TransactionHistory {
  count: number;
  next: null;
  previous: null;
 results: {
  id: number; 
  api_remark: string;
  amount: string;
  created_on: string;
  phone_number: string;
  reference: string;
  status: string;
  transaction_type: string;
  old_balance: string;
  new_balance:string;
  service_type: string;
}
}


export interface GetBalance {
  wallet_balance: number;
  commission_balance: number;
}


