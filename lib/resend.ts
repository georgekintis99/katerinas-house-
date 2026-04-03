import { Resend } from 'resend'

export const resend = new Resend(process.env.RESEND_API_KEY || 're_placeholder')

export const FROM_EMAIL = 'noreply@katerinashouse.com'
export const OWNER_EMAIL = 'georgekintis99@gmail.com'
export const OWNER_NAME = "Katerina's House"
