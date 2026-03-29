export type User = {
  id: string
  fullName: string
  email: string
  role: string
  createdAt: string
  termsAcceptedAt: string
  enabled: boolean
  organization?: string
}
