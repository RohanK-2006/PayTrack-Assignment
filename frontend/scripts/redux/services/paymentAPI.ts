import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { URL } from '../../utils/constants';

export interface Payment {
  id: string;
  recipient: string;
  amount: number;
  description: string;
  date: string;
}

interface PaymentsResponse {
  success: boolean;
  count: number;
  totalAmt: number;
  data: Payment[];
}

interface AddPaymentResponse {
  success: boolean;
  message: string;
  data: Payment;
}

interface AddPaymentRequest {
  recipient: string;
  amount: number;
  description: string;
}

export const paymentAPI = createApi({
  reducerPath: 'paymentApi',
  baseQuery: fetchBaseQuery({
    baseUrl: URL,
  }),

  tagTypes: ['Payments'],

  endpoints: (builder) => ({
    //get all payments
    getPayments: builder.query<PaymentsResponse, void>({
      query: () => '/payments',
      providesTags: ['Payments'],
    }),

    //add new payment
    addPayment: builder.mutation<
      AddPaymentResponse,
      AddPaymentRequest
    >({
      query: (newPayment) => ({
        url: '/payments',
        method: 'POST',
        body: newPayment,
      }),
      invalidatesTags: ['Payments'],
    }),
  }),
});


// Exporting hooks
export const {
  useGetPaymentsQuery,
  useAddPaymentMutation,
} = paymentAPI;