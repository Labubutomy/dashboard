import { createEffect } from 'effector'
import { api } from '@shared/api/base'

export interface PaymentMethod {
  id: string
  type: 'card' | 'paypal' | 'crypto'
  last4?: string
  brand?: string
  isDefault: boolean
}

export interface Transaction {
  id: string
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed'
  description: string
  createdAt: string
  taskId?: string
}

export interface Invoice {
  id: string
  amount: number
  currency: string
  status: 'draft' | 'sent' | 'paid' | 'overdue'
  dueDate: string
  createdAt: string
  downloadUrl: string
}

// Effects for billing operations
export const getPaymentMethodsFx = createEffect<void, PaymentMethod[]>(
  async () => {
    const response = await api.get<PaymentMethod[]>('/billing/payment-methods')
    return response.data
  }
)

export const addPaymentMethodFx = createEffect<{ type: string; token: string }, PaymentMethod>(
  async (data) => {
    const response = await api.post<PaymentMethod>('/billing/payment-methods', data)
    return response.data
  }
)

export const setDefaultPaymentMethodFx = createEffect<string, void>(
  async (id) => {
    await api.put(`/billing/payment-methods/${id}/default`)
  }
)

export const deletePaymentMethodFx = createEffect<string, void>(
  async (id) => {
    await api.delete(`/billing/payment-methods/${id}`)
  }
)

export const getTransactionsFx = createEffect<{ limit?: number; offset?: number }, Transaction[]>(
  async (params) => {
    const response = await api.get<Transaction[]>('/billing/transactions', { params })
    return response.data
  }
)

export const getInvoicesFx = createEffect<void, Invoice[]>(
  async () => {
    const response = await api.get<Invoice[]>('/billing/invoices')
    return response.data
  }
)

export const downloadInvoiceFx = createEffect<string, Blob>(
  async (id) => {
    const response = await api.get(`/billing/invoices/${id}/download`, { responseType: 'blob' })
    return response.data
  }
)

export const makePaymentFx = createEffect<{ taskId: string; amount: number; paymentMethodId: string }, void>(
  async (data) => {
    await api.post('/billing/payments', data)
  }
)
