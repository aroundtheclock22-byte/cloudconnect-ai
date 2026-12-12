/** Operator details shown on the public legal pages. Set SUPPORT_EMAIL / COMPANY_NAME on the web service. */
export function legal() {
  return {
    company: process.env.COMPANY_NAME || 'CloudConnect AI',
    email: process.env.SUPPORT_EMAIL || '',
    updated: 'December 12, 2026',
  };
}
