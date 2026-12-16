export type InvoiceStatus = "Paid" | "Open" | "Past due";
export type InvoiceStatusFilter = "all" | InvoiceStatus;

export type Invoice = {
  id: string;
  description: string;
  issuedAt: string;
  dueAt: string;
  amount: number;
  status: InvoiceStatus;
  paymentMethod: string;
};