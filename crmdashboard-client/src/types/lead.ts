export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'converted' | 'unqualified'

export type Lead = {
  id: number
  name: string
  company: string
  email: string
  phone: string
  status: LeadStatus
  source: string
  estimatedValue: number
  createdDate: string
  owner: string
}

export type LeadSummary = {
  totalLeads: number
  newLeads: number
  contactedLeads: number
  qualifiedLeads: number
  convertedLeads: number
  unqualifiedLeads: number
  totalEstimatedValue: number
  currency: string
}
