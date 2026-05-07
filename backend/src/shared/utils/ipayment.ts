import { Document } from "mongoose";
import { referenceType } from "../helpers/referenceType.enum";

export interface IPayment extends Document {
    reference_type:referenceType.BOOKING | referenceType.ORDER;
    reference_id: string;
    amount: number;
    currency: string;
    status: string;
    provider: string;
    checkout_url?: string;
    transaction_id?: string;
    phone_number?: string;
    origin_url: string;
    created_at: Date;
  }