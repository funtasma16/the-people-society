/**
 * PURPL Dominicana config.
 * Override with NEXT_PUBLIC_ env vars when needed.
 */
export interface PurplTicketType {
  typeId: string;
  name: string;
  price: number;
  currency: string;
  maxPerOrder: number;
  /** When false, shown grayed/struck and not purchasable. */
  available?: boolean;
}

export const purplConfig = {
  panelApi:
    process.env.NEXT_PUBLIC_PURPL_PANEL_API ?? "https://panel.purpl.do",
  eventId:
    process.env.NEXT_PUBLIC_PURPL_EVENT_ID ?? "6a74281003a74311df18e17a",
  // Guest list / approval ticket (existing flow)
  approvalTicketTypeId:
    process.env.NEXT_PUBLIC_PURPL_TICKET_TYPE_ID ??
    "ticket-1785997233546-pnqurnn8r",
  companyId:
    process.env.NEXT_PUBLIC_PURPL_COMPANY_ID ?? "6a74273103a74311df18e174",
  // Paid tickets on sale (checkout)
  tickets: [
    {
      typeId: "ticket-1785999785623-sfx55nh0x",
      name: "First Release",
      price: 2000,
      currency: "RD$",
      maxPerOrder: 10,
      available: true,
    },
    {
      typeId: "ticket-1785999841735-vjbzuqrx0",
      name: "Second Release",
      price: 2500,
      currency: "RD$",
      maxPerOrder: 10,
      available: false,
    },
  ] as PurplTicketType[],
};

export const purplEndpoints = {
  approvalRequests: `${purplConfig.panelApi}/public/approval-requests`,
  createPayment: `${purplConfig.panelApi}/public/createPayment`,
  event: `${purplConfig.panelApi}/public/events/${purplConfig.eventId}`,
};

/** Kept for guest list modal */
export const purplApprovalConfig = {
  apiUrl: purplEndpoints.approvalRequests,
  eventId: purplConfig.eventId,
  ticketTypeId: purplConfig.approvalTicketTypeId,
  companyId: purplConfig.companyId,
};
