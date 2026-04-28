import { Platform } from 'react-native';

export type UserRole = 'admin' | 'customer';

export type AuthUser = {
  id: string;
  full_name: string;
  email: string;
  phone_number: string;
  role: UserRole;
  has_subscription: boolean;
};

export type DashboardCard = {
  title: string;
  value: string;
  description: string;
};

export type PaymentType = 'daily' | 'weekly' | 'monthly' | 'yearly';
export type InstallmentStatus = 'paid' | 'partial' | 'skipped' | 'pending';

export type DashboardSummaryMetric = {
  label: string;
  value: string;
  trend: string;
  tone: 'positive' | 'negative' | 'neutral';
};

export type DashboardDailyCard = {
  day: string;
  invested: string;
  returns: string;
  profit_or_loss: string;
  tone: 'positive' | 'negative' | 'neutral';
};

export type DashboardResponse = {
  message: string;
  user_id: string;
  role: UserRole;
  has_subscription: boolean;
  summary: DashboardSummaryMetric[];
  daily_cards: DashboardDailyCard[];
};

export type AuthResponse = {
  access_token: string;
  token_type: string;
  user: AuthUser;
};

export type Village = {
  id: string;
  owner_user_id: string;
  name: string;
  day: string;
  customer_count: number;
};

export type VillagePayload = {
  name: string;
  day: string;
};

export type Customer = {
  id: string;
  owner_user_id: string;
  village_id: string;
  full_name: string;
  address: string;
  amount_lent: number;
  payment_type: PaymentType;
  installment_amount: number;
  installment_count: number;
  phone_number: string;
  image_url: string | null;
  aadhar_number: string;
  aadhar_image_url: string | null;
  external_customer_id: string;
};

export type CustomerPayload = {
  full_name: string;
  address: string;
  amount_lent: number;
  payment_type: PaymentType;
  installment_amount: number;
  installment_count: number;
  phone_number: string;
  image_url?: string | null;
  aadhar_number: string;
  aadhar_image_url?: string | null;
};

export type InstallmentCalendarEntry = {
  due_date: string;
  amount_due: number;
  amount_paid: number;
  status: InstallmentStatus;
};

export type CustomerDetail = {
  customer: Customer;
  installments_paid: number;
  installments_left: number;
  installments_skipped: number;
  calendar: InstallmentCalendarEntry[];
};

export type RegisterPayload = {
  user_id: string;
  full_name: string;
  email: string;
  phone_number: string;
  password: string;
  role?: UserRole;
};

const fallbackApiUrl =
  Platform.OS === 'android' ? 'http://10.0.2.2:8010/api' : 'http://localhost:8010/api';

export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? fallbackApiUrl;

async function parseResponse<T>(response: Response): Promise<T> {
  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const detail = payload && typeof payload === 'object' && 'detail' in payload ? String(payload.detail) : 'Request failed';
    throw new Error(detail);
  }

  return payload as T;
}

export async function login(identifier: string, password: string): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ identifier, password }),
  });

  return parseResponse<AuthResponse>(response);
}

export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      role: payload.role ?? 'customer',
    }),
  });

  return parseResponse<AuthResponse>(response);
}

export async function fetchDashboard(token: string): Promise<DashboardResponse> {
  const response = await fetch(`${API_URL}/auth/dashboard`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return parseResponse<DashboardResponse>(response);
}

function authHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };
}

export async function fetchVillages(token: string): Promise<Village[]> {
  const response = await fetch(`${API_URL}/finance/villages`, {
    headers: authHeaders(token),
  });

  return parseResponse<Village[]>(response);
}

export async function createVillage(token: string, payload: VillagePayload): Promise<Village> {
  const response = await fetch(`${API_URL}/finance/villages`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });

  return parseResponse<Village>(response);
}

export async function updateVillage(token: string, villageId: string, payload: VillagePayload): Promise<Village> {
  const response = await fetch(`${API_URL}/finance/villages/${villageId}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });

  return parseResponse<Village>(response);
}

export async function deleteVillage(token: string, villageId: string): Promise<void> {
  const response = await fetch(`${API_URL}/finance/villages/${villageId}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });

  if (!response.ok) {
    await parseResponse(response);
  }
}

export async function fetchVillageCustomers(token: string, villageId: string): Promise<Customer[]> {
  const response = await fetch(`${API_URL}/finance/villages/${villageId}/customers`, {
    headers: authHeaders(token),
  });

  return parseResponse<Customer[]>(response);
}

export async function createCustomer(token: string, villageId: string, payload: CustomerPayload): Promise<Customer> {
  const response = await fetch(`${API_URL}/finance/villages/${villageId}/customers`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });

  return parseResponse<Customer>(response);
}

export async function updateCustomer(token: string, customerId: string, payload: CustomerPayload): Promise<Customer> {
  const response = await fetch(`${API_URL}/finance/customers/${customerId}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });

  return parseResponse<Customer>(response);
}

export async function deleteCustomer(token: string, customerId: string): Promise<void> {
  const response = await fetch(`${API_URL}/finance/customers/${customerId}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });

  if (!response.ok) {
    await parseResponse(response);
  }
}

export async function fetchCustomerDetail(token: string, customerId: string): Promise<CustomerDetail> {
  const response = await fetch(`${API_URL}/finance/customers/${customerId}`, {
    headers: authHeaders(token),
  });

  return parseResponse<CustomerDetail>(response);
}
