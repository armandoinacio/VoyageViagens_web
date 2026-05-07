export class Payment {
    constructor(
      public payment_id: string,
      public reference_type: string,
      public reference_id: string,
      public amount: number,
      public currency: string,
      public status: string,
      public provider: string,
      public checkout_url?: string,
      public transaction_id?: string,
      public created_at: string = new Date().toISOString()
    ) {}
  }
  