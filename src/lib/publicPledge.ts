/** Fields that may appear on the public advocates wall. No email, phone, or userId. */
export type PublicPledge = {
  id: string;
  fullName: string;
  city: string;
  supportType: string;
  amount?: number;
  message?: string;
  createdAt: string;
};

export function toPublicPledge(raw: Record<string, unknown>, id: string): PublicPledge {
  const amount = typeof raw.amount === 'number' && raw.amount >= 0 ? raw.amount : undefined;
  const message = typeof raw.message === 'string' ? raw.message.slice(0, 500) : '';

  return {
    id,
    fullName: typeof raw.fullName === 'string' ? raw.fullName.slice(0, 100) : 'Anonymous Advocate',
    city: typeof raw.city === 'string' ? raw.city.slice(0, 80) : 'Pakistan',
    supportType: typeof raw.supportType === 'string' ? raw.supportType.slice(0, 50) : 'Community Advocate',
    amount,
    message,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : new Date().toISOString(),
  };
}

export function publicPledgeWritePayload(input: {
  fullName: string;
  city?: string;
  supportType: string;
  amount?: number;
  message?: string;
  createdAt: string;
}) {
  return {
    fullName: input.fullName.trim().slice(0, 100),
    city: (input.city || 'Pakistan').trim().slice(0, 80),
    supportType: String(input.supportType).slice(0, 50),
    amount: typeof input.amount === 'number' && input.amount >= 0 ? input.amount : 0,
    message: (input.message || '').trim().slice(0, 500),
    createdAt: input.createdAt,
  };
}
