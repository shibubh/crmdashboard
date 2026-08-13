export type CustomerStatus = 'active' | 'inactive' | 'prospect' | 'churned'

export type Customer = {
  id: number
  name: string
  company: string
  email: string
  phone: string
  status: CustomerStatus
  lifetimeValue: number
  lastContactDate: string
  owner: string
}

export type CustomerSummary = {
  totalCustomers: number
  activeCustomers: number
  inactiveCustomers: number
  prospects: number
  churnedCustomers: number
  totalLifetimeValue: number
  currency: string
}
