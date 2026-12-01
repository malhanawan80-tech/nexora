import Stripe from 'stripe'
import { loadStripe } from '@stripe/stripe-js'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-04-10',
  typescript: true,
})

export const getStripe = () => {
  return loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
}

export async function createCheckoutSession({
  lineItems,
  successUrl,
  cancelUrl,
  customerEmail,
  metadata,
  mode = 'payment',
}: {
  lineItems: Stripe.Checkout.SessionCreateParams.LineItem[]
  successUrl: string
  cancelUrl: string
  customerEmail?: string
  metadata?: Record<string, string>
  mode?: 'payment' | 'subscription'
}) {
  const session = await stripe.checkout.sessions.create({
    paymentMethodTypes: ['card'],
    lineItems,
    mode,
    successUrl,
    cancelUrl,
    customerEmail,
    metadata,
    allowPromotionCodes: true,
    billingAddressCollection: 'required',
    shippingAddressCollection: {
      allowedCountries: ['US', 'CA', 'GB', 'AU', 'DE', 'FR', 'NL', 'JP', 'SG'],
    },
  })
  return session
}

export async function createSubscriptionSession({
  priceId,
  successUrl,
  cancelUrl,
  customerId,
  metadata,
}: {
  priceId: string
  successUrl: string
  cancelUrl: string
  customerId?: string
  metadata?: Record<string, string>
}) {
  const session = await stripe.checkout.sessions.create({
    paymentMethodTypes: ['card'],
    lineItems: [{ price: priceId, quantity: 1 }],
    mode: 'subscription',
    successUrl,
    cancelUrl,
    customer: customerId,
    metadata,
    allowPromotionCodes: true,
    billingAddressCollection: 'required',
    subscriptionData: {
      trialPeriodDays: 14,
      metadata,
    },
  })
  return session
}

export async function createCustomer(email: string, name: string, metadata?: Record<string, string>) {
  const customer = await stripe.customers.create({
    email,
    name,
    metadata,
  })
  return customer
}

export async function createConnectedAccount({
  email,
  country = 'US',
  type = 'express',
}: {
  email: string
  country?: string
  type?: 'standard' | 'express' | 'custom'
}) {
  const account = await stripe.accounts.create({
    type,
    email,
    country,
    capabilities: {
      card_payments: { requested: true },
      transfers: { requested: true },
    },
    businessType: 'individual',
  })
  return account
}

export async function createAccountLink({
  accountId,
  refreshUrl,
  returnUrl,
  type = 'account_onboarding',
}: {
  accountId: string
  refreshUrl: string
  returnUrl: string
  type?: 'account_onboarding' | 'account_update'
}) {
  const accountLink = await stripe.accountLinks.create({
    account: accountId,
    refreshUrl,
    returnUrl,
    type,
  })
  return accountLink
}

export async function createTransfer({
  amount,
  currency = 'usd',
  destination,
  metadata,
}: {
  amount: number
  currency?: string
  destination: string
  metadata?: Record<string, string>
}) {
  const transfer = await stripe.transfers.create({
    amount: Math.round(amount * 100),
    currency,
    destination,
    metadata,
  })
  return transfer
}

export async function createPayout({
  amount,
  currency = 'usd',
  destination,
  metadata,
}: {
  amount: number
  currency?: string
  destination: string
  metadata?: Record<string, string>
}) {
  const payout = await stripe.payouts.create({
    amount: Math.round(amount * 100),
    currency,
    destination,
    metadata,
  })
  return payout
}

export async function getBalance(accountId: string) {
  const balance = await stripe.balance.retrieve({ stripeAccount: accountId })
  return balance
}

export async function getAccount(accountId: string) {
  const account = await stripe.accounts.retrieve(accountId)
  return account
}

export async function updateAccount(accountId: string, params: Stripe.AccountUpdateParams) {
  const account = await stripe.accounts.update(accountId, params)
  return account
}

export async function createPortalSession({
  customerId,
  returnUrl,
}: {
  customerId: string
  returnUrl: string
}) {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    returnUrl,
  })
  return session
}

export async function cancelSubscription(subscriptionId: string) {
  const subscription = await stripe.subscriptions.cancel(subscriptionId)
  return subscription
}

export async function getSubscription(subscriptionId: string) {
  const subscription = await stripe.subscriptions.retrieve(subscriptionId)
  return subscription
}

export async function listPrices(lookupKeys: string[]) {
  const prices = await stripe.prices.list({
    lookupKeys,
    expand: ['data.product'],
  })
  return prices.data
}

export const STRIPE_PRICE_IDS = {
  proMonthly: process.env.STRIPE_PRICE_PRO_MONTHLY!,
  proYearly: process.env.STRIPE_PRICE_PRO_YEARLY!,
  enterpriseMonthly: process.env.STRIPE_PRICE_ENTERPRISE_MONTHLY!,
  enterpriseYearly: process.env.STRIPE_PRICE_ENTERPRISE_YEARLY!,
} as const

export const STRIPE_WEBHOOK_EVENTS = {
  CHECKOUT_SESSION_COMPLETED: 'checkout.session.completed',
  CUSTOMER_SUBSCRIPTION_CREATED: 'customer.subscription.created',
  CUSTOMER_SUBSCRIPTION_UPDATED: 'customer.subscription.updated',
  CUSTOMER_SUBSCRIPTION_DELETED: 'customer.subscription.deleted',
  INVOICE_PAYMENT_SUCCEEDED: 'invoice.payment_succeeded',
  INVOICE_PAYMENT_FAILED: 'invoice.payment_failed',
  PAYOUT_PAID: 'payout.paid',
  PAYOUT_FAILED: 'payout.failed',
  ACCOUNT_UPDATED: 'account.updated',
  TRANSFER_CREATED: 'transfer.created',
} as const