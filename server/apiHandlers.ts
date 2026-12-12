import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

export interface InquiryPayload {
  fullName: string;
  businessName?: string;
  email: string;
  whatsapp?: string;
  country?: string;
  preferredContactMethod?: string;
  businessActivity?: string;
  industry?: string;
  targetAudience?: string;
  hasWebsite?: string;
  existingWebsiteUrl?: string;
  businessDescription?: string;
  websiteType?: string;
  pageCount?: string;
  requiredFeatures?: string[];
  preferredStyle?: string;
  preferredColors?: string;
  existingAssets?: string[];
  referenceUrls?: string;
  currency?: string;
  estimatedBudget?: string;
  timeline?: string;
  projectDescription?: string;
  problemToSolve?: string;
  successDefinition?: string;
  additionalRequirements?: string;
  consentRequired: boolean;
  marketingConsent?: boolean;
  website_trap?: string;
  formStartedAt?: number;
}

export interface NewsletterPayload {
  firstName: string;
  email: string;
  marketingConsent: boolean;
  website_trap?: string;
}

export interface UnsubscribePayload {
  email?: string;
  token?: string;
}

interface StoredInquiry extends Record<string, unknown> {
  id: string;
  submittedAt: string;
}

interface StoredSubscriber {
  id: string;
  firstName: string;
  email: string;
  subscribedAt: string;
  unsubscribedAt: string | null;
  unsubscribeToken: string;
  source: string;
}

export interface ApiResult {
  status: number;
  body: Record<string, unknown>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(clientKey);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

function cleanText(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function cleanStringArray(value: unknown, maxItems = 20, maxItemLen = 80): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxItemLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

function validateOptionalUrlList(raw: string): string | null {
  if (!raw) return null;
  const parts = raw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 6);

  for (const part of parts) {
    const candidate = /^https?:\/\//i.test(part) ? part : `https://${part}`;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return 'Reference URLs must use http or https.';
      }
    } catch {
      return `Please enter a valid URL (invalid entry: "${part.slice(0, 40)}").`;
    }
  }
  return null;
}

function getDataDir(): string {
  return path.resolve(process.cwd(), 'data');
}

async function readJsonFile<T>(filename: string): Promise<T[]> {
  const dataDir = getDataDir();
  const target = path.resolve(dataDir, filename);
  if (!target.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
  try {
    const content = await fs.readFile(target, 'utf8');
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') return [];
    throw err;
  }
}

async function writeJsonFile<T>(filename: string, items: T[]): Promise<boolean> {
  const dataDir = getDataDir();
  const target = path.resolve(dataDir, filename);
  if (!target.startsWith(dataDir + path.sep)) {
    throw new Error('Invalid storage path');
  }
  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.writeFile(target, JSON.stringify(items, null, 2), 'utf8');
    return true;
  } catch {
    return false;
  }
}

async function forwardInquiryToConfiguredServices(inquiry: StoredInquiry): Promise<boolean> {
  let deliveredExternally = false;

  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const parsed = new URL(webhookUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        const res = await fetch(parsed.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'project_inquiry',
            studio: 'Webflown',
            inquiry,
          }),
        });
        if (res.ok) deliveredExternally = true;
      }
    } catch {
      // Logged only internally; storage check handles overall availability
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim() || 'mairaak782@gmail.com';
  if (resendApiKey) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Webflown <onboarding@resend.dev>',
          to: [receiverEmail],
          reply_to: String(inquiry.email || ''),
          subject: `New Project Inquiry — ${String(inquiry.fullName || 'Prospective Client')}`,
          text: [
            `Inquiry ID: ${inquiry.id}`,
            `Submitted: ${inquiry.submittedAt}`,
            `Name: ${inquiry.fullName}`,
            `Business: ${inquiry.businessName || 'Not provided'}`,
            `Email: ${inquiry.email}`,
            `WhatsApp: ${inquiry.whatsapp || 'Not provided'}`,
            `Country: ${inquiry.country || 'Not provided'}`,
            `Preferred Contact: ${inquiry.preferredContactMethod || 'Not specified'}`,
            `Website Type: ${inquiry.websiteType || 'Not specified'}`,
            `Pages: ${inquiry.pageCount || 'Not specified'}`,
            `Budget: ${inquiry.currency || 'USD'} — ${inquiry.estimatedBudget || 'Not decided'}`,
            `Timeline: ${inquiry.timeline || 'Not specified'}`,
            `Project Details: ${inquiry.projectDescription || 'Not provided'}`,
          ].join('\n'),
        }),
      });
      if (res.ok) deliveredExternally = true;
    } catch {
      // Handled by persistence check below
    }
  }

  return deliveredExternally;
}

export async function handleInquirySubmission(
  rawBody: unknown,
  clientKey: string,
): Promise<ApiResult> {
  if (!checkRateLimit(`inquiry:${clientKey}`)) {
    return {
      status: 429,
      body: {
        success: false,
        error: 'Too many submissions from this connection. Please wait a few minutes or reach out directly via email or WhatsApp.',
      },
    };
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return { status: 400, body: { success: false, error: 'Invalid request payload.' } };
  }

  const payload = rawBody as Partial<InquiryPayload>;

  // Honeypot spam protection
  if (typeof payload.website_trap === 'string' && payload.website_trap.trim().length > 0) {
    return { status: 400, body: { success: false, error: 'Automated submission rejected.' } };
  }

  // Minimum fill duration check (prevents instant bot submissions)
  if (typeof payload.formStartedAt === 'number' && Date.now() - payload.formStartedAt < 1200) {
    return {
      status: 400,
      body: { success: false, error: 'Please review your details before submitting.' },
    };
  }

  const fullName = cleanText(payload.fullName, 120);
  const email = cleanText(payload.email, 160).toLowerCase();
  const consentRequired = payload.consentRequired === true;

  if (!fullName || fullName.length < 2) {
    return { status: 400, body: { success: false, error: 'Please enter your full name.' } };
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return { status: 400, body: { success: false, error: 'Please provide a valid email address.' } };
  }
  if (!consentRequired) {
    return {
      status: 400,
      body: {
        success: false,
        error: 'Please confirm consent so Webflown can respond to your inquiry.',
      },
    };
  }

  const existingWebsiteUrl = cleanText(payload.existingWebsiteUrl, 300);
  if (existingWebsiteUrl) {
    const err = validateOptionalUrlList(existingWebsiteUrl);
    if (err) return { status: 400, body: { success: false, error: err } };
  }

  const referenceUrls = cleanText(payload.referenceUrls, 1000);
  if (referenceUrls) {
    const err = validateOptionalUrlList(referenceUrls);
    if (err) return { status: 400, body: { success: false, error: err } };
  }

  const inquiryRecord: StoredInquiry = {
    id: `inq_${crypto.randomBytes(6).toString('hex')}`,
    submittedAt: new Date().toISOString(),
    fullName,
    businessName: cleanText(payload.businessName, 160),
    email,
    whatsapp: cleanText(payload.whatsapp, 40),
    country: cleanText(payload.country, 80),
    preferredContactMethod: cleanText(payload.preferredContactMethod, 60),
    businessActivity: cleanText(payload.businessActivity, 500),
    industry: cleanText(payload.industry, 120),
    targetAudience: cleanText(payload.targetAudience, 300),
    hasWebsite: cleanText(payload.hasWebsite, 40),
    existingWebsiteUrl,
    businessDescription: cleanText(payload.businessDescription, 1500),
    websiteType: cleanText(payload.websiteType, 80),
    pageCount: cleanText(payload.pageCount, 60),
    requiredFeatures: cleanStringArray(payload.requiredFeatures),
    preferredStyle: cleanText(payload.preferredStyle, 60),
    preferredColors: cleanText(payload.preferredColors, 200),
    existingAssets: cleanStringArray(payload.existingAssets),
    referenceUrls,
    currency: cleanText(payload.currency, 10) || 'USD',
    estimatedBudget: cleanText(payload.estimatedBudget, 80),
    timeline: cleanText(payload.timeline, 80),
    projectDescription: cleanText(payload.projectDescription, 3000),
    problemToSolve: cleanText(payload.problemToSolve, 1500),
    successDefinition: cleanText(payload.successDefinition, 1500),
    additionalRequirements: cleanText(payload.additionalRequirements, 1500),
    consentRequired: true,
    marketingConsent: payload.marketingConsent === true,
  };

  let savedLocally = false;
  try {
    const existing = await readJsonFile<StoredInquiry>('inquiries.json');
    existing.unshift(inquiryRecord);
    savedLocally = await writeJsonFile('inquiries.json', existing.slice(0, 500));
  } catch {
    savedLocally = false;
  }

  const forwardedExternally = await forwardInquiryToConfiguredServices(inquiryRecord);

  if (!savedLocally && !forwardedExternally) {
    return {
      status: 503,
      body: {
        success: false,
        error:
          'The inquiry storage backend is not yet configured in this hosting environment. Please email mairaak782@gmail.com or message on WhatsApp directly.',
      },
    };
  }

  return {
    status: 201,
    body: {
      success: true,
      inquiryId: inquiryRecord.id,
      submittedAt: inquiryRecord.submittedAt,
    },
  };
}

export async function handleNewsletterSubscribe(
  rawBody: unknown,
  clientKey: string,
): Promise<ApiResult> {
  if (!checkRateLimit(`newsletter:${clientKey}`)) {
    return {
      status: 429,
      body: {
        success: false,
        error: 'Too many subscription attempts. Please try again in a few minutes.',
      },
    };
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return { status: 400, body: { success: false, error: 'Invalid request payload.' } };
  }

  const payload = rawBody as Partial<NewsletterPayload>;

  if (typeof payload.website_trap === 'string' && payload.website_trap.trim().length > 0) {
    return { status: 400, body: { success: false, error: 'Automated submission rejected.' } };
  }

  const firstName = cleanText(payload.firstName, 80);
  const email = cleanText(payload.email, 160).toLowerCase();
  const marketingConsent = payload.marketingConsent === true;

  if (!firstName) {
    return { status: 400, body: { success: false, error: 'Please enter your first name.' } };
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    return { status: 400, body: { success: false, error: 'Please enter a valid email address.' } };
  }
  if (!marketingConsent) {
    return {
      status: 400,
      body: {
        success: false,
        error: 'Explicit marketing consent is required before subscribing.',
      },
    };
  }

  let externalProvider: 'brevo' | 'mailchimp' | 'local' = 'local';

  // Server-side Brevo integration (if configured)
  const brevoKey = process.env.BREVO_API_KEY?.trim();
  const brevoListId = process.env.BREVO_LIST_ID?.trim();
  if (brevoKey && brevoListId) {
    const listIdNum = Number(brevoListId);
    if (Number.isFinite(listIdNum)) {
      const brevoRes = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: {
          'api-key': brevoKey,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email,
          attributes: { FIRSTNAME: firstName },
          listIds: [listIdNum],
          updateEnabled: true,
        }),
      });
      if (!brevoRes.ok) {
        return {
          status: 502,
          body: {
            success: false,
            error: 'Unable to complete newsletter subscription with the email service right now.',
          },
        };
      }
      externalProvider = 'brevo';
    }
  } else {
    // Server-side Mailchimp integration (if configured)
    const mcKey = process.env.MAILCHIMP_API_KEY?.trim();
    const mcAudience = process.env.MAILCHIMP_AUDIENCE_ID?.trim();
    const mcPrefix = process.env.MAILCHIMP_SERVER_PREFIX?.trim();
    if (mcKey && mcAudience && mcPrefix && /^[a-z0-9-]+$/i.test(mcPrefix)) {
      const subscriberHash = crypto.createHash('md5').update(email).digest('hex');
      const auth = Buffer.from(`anystring:${mcKey}`).toString('base64');
      const mcRes = await fetch(
        `https://${mcPrefix}.api.mailchimp.com/3.0/lists/${encodeURIComponent(mcAudience)}/members/${subscriberHash}`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Basic ${auth}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email_address: email,
            status_if_new: 'subscribed',
            status: 'subscribed',
            merge_fields: { FNAME: firstName },
          }),
        },
      );
      if (!mcRes.ok) {
        return {
          status: 502,
          body: {
            success: false,
            error: 'Unable to complete newsletter subscription with the email service right now.',
          },
        };
      }
      externalProvider = 'mailchimp';
    }
  }

  // Local subscription storage (for development, Node self-hosting, and unsubscribe token tracking)
  const unsubscribeToken = crypto.randomBytes(16).toString('hex');
  let savedLocally = false;
  try {
    const subscribers = await readJsonFile<StoredSubscriber>('subscribers.json');
    const existingIdx = subscribers.findIndex((s) => s.email === email);
    const record: StoredSubscriber = {
      id: existingIdx >= 0 ? subscribers[existingIdx].id : `sub_${crypto.randomBytes(6).toString('hex')}`,
      firstName,
      email,
      subscribedAt: new Date().toISOString(),
      unsubscribedAt: null,
      unsubscribeToken,
      source: externalProvider,
    };
    if (existingIdx >= 0) {
      subscribers[existingIdx] = record;
    } else {
      subscribers.unshift(record);
    }
    savedLocally = await writeJsonFile('subscribers.json', subscribers);
  } catch {
    savedLocally = false;
  }

  if (!savedLocally && externalProvider === 'local') {
    return {
      status: 503,
      body: {
        success: false,
        error:
          'Newsletter storage is not yet configured in this hosting environment. Configure Brevo or Mailchimp credentials to enable live signups.',
      },
    };
  }

  return {
    status: 201,
    body: {
      success: true,
      message: 'You are subscribed to updates from Webflown.',
      unsubscribeUrl: `/unsubscribe?email=${encodeURIComponent(email)}&token=${encodeURIComponent(unsubscribeToken)}`,
    },
  };
}

export async function handleNewsletterUnsubscribe(
  rawBody: unknown,
  clientKey: string,
): Promise<ApiResult> {
  if (!checkRateLimit(`unsubscribe:${clientKey}`)) {
    return {
      status: 429,
      body: { success: false, error: 'Too many requests. Please try again shortly.' },
    };
  }

  if (!rawBody || typeof rawBody !== 'object') {
    return { status: 400, body: { success: false, error: 'Invalid request payload.' } };
  }

  const payload = rawBody as Partial<UnsubscribePayload>;
  const email = cleanText(payload.email, 160).toLowerCase();
  const token = cleanText(payload.token, 100);

  if (!email && !token) {
    return {
      status: 400,
      body: { success: false, error: 'Please provide your email address to unsubscribe.' },
    };
  }

  if (email && !EMAIL_REGEX.test(email)) {
    return { status: 400, body: { success: false, error: 'Please enter a valid email address.' } };
  }

  let targetEmail = email;
  let updatedLocally = false;

  try {
    const subscribers = await readJsonFile<StoredSubscriber>('subscribers.json');
    const idx = subscribers.findIndex((s) =>
      token ? s.unsubscribeToken === token : s.email === email,
    );
    if (idx >= 0) {
      targetEmail = subscribers[idx].email;
      subscribers[idx].unsubscribedAt = new Date().toISOString();
      updatedLocally = await writeJsonFile('subscribers.json', subscribers);
    }
  } catch {
    updatedLocally = false;
  }

  // Also unsubscribe in Brevo or Mailchimp if configured on server
  let updatedExternal = false;
  const brevoKey = process.env.BREVO_API_KEY?.trim();
  const brevoListId = process.env.BREVO_LIST_ID?.trim();
  if (brevoKey && brevoListId && targetEmail) {
    const res = await fetch(
      `https://api.brevo.com/v3/contacts/${encodeURIComponent(targetEmail)}`,
      {
        method: 'PUT',
        headers: {
          'api-key': brevoKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ emailBlacklisted: true }),
      },
    );
    if (res.ok || res.status === 404) updatedExternal = true;
  }

  const mcKey = process.env.MAILCHIMP_API_KEY?.trim();
  const mcAudience = process.env.MAILCHIMP_AUDIENCE_ID?.trim();
  const mcPrefix = process.env.MAILCHIMP_SERVER_PREFIX?.trim();
  if (mcKey && mcAudience && mcPrefix && targetEmail && /^[a-z0-9-]+$/i.test(mcPrefix)) {
    const subscriberHash = crypto.createHash('md5').update(targetEmail).digest('hex');
    const auth = Buffer.from(`anystring:${mcKey}`).toString('base64');
    const res = await fetch(
      `https://${mcPrefix}.api.mailchimp.com/3.0/lists/${encodeURIComponent(mcAudience)}/members/${subscriberHash}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Basic ${auth}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'unsubscribed' }),
      },
    );
    if (res.ok || res.status === 404) updatedExternal = true;
  }

  if (!updatedLocally && !updatedExternal) {
    return {
      status: 200,
      body: {
        success: true,
        message:
          'If that email address was on our update list, it has been marked unsubscribed.',
      },
    };
  }

  return {
    status: 200,
    body: {
      success: true,
      message: 'You have been unsubscribed from Webflown updates.',
    },
  };
}
