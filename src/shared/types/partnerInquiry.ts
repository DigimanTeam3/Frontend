// Partner inquiry (S26). Spec: issue #131.

/** Plans a partner can ask about. */
export const PARTNER_PLANS = ['brand_mission', 'verified_visit', 'promotion'] as const
export type PartnerPlan = (typeof PARTNER_PLANS)[number]

/** Body of POST /partner/inquiries. */
export interface PartnerInquiryBody {
  organization: string
  contactName: string
  email: string
  plan: PartnerPlan
  message: string
}

/** 201 answer of POST /partner/inquiries. */
export interface PartnerInquiryResponse {
  inquiryId: string
}
