import dotenv from 'dotenv';

dotenv.config();

/**
 * Login roles used by the feature files, e.g. Login to Leaftaps CRM as "SALESMANAGER".
 * Values come from .env; the defaults are the public Leaftaps demo users.
 * Keep real credentials in .env only (it is git-ignored).
 */
export const credentials: Record<string, { username: string; password: string }> = {
  SALESMANAGER: {
    username: process.env.SALESMANAGER_USERNAME || 'Demosalesmanager',
    password: process.env.SALESMANAGER_PASSWORD || 'crmsfa'
  },
  CSR: {
    username: process.env.CSR_USERNAME || 'demoCSR',
    password: process.env.CSR_PASSWORD || 'crmsfa'
  }
};

export function getCredentials(role: string) {
  const user = credentials[role];
  if (!user) {
    throw new Error(`Unknown role "${role}". Available roles: ${Object.keys(credentials).join(', ')}`);
  }
  return user;
}
