import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
  apiVersion: '2024-12-18.acacia',
})

export type CheckoutSessionData = {
  guestName: string
  guestEmail: string
  guestPhone: string
  checkIn: string
  checkOut: string
  nights: number
  guests: number
  paymentType: 'deposit' | 'full'
  totalAmount: number // in EUR cents
  depositAmount: number // in EUR cents
}
