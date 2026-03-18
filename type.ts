export type PaymentHistoryT = {
    "id": string,
    "fullName":string,
    "email": string,
    "phone": string,
    "country": string,
    "role":string,
    "paymentProvider":string | null,
    "isActive": boolean,
    "createdAt": string
  }