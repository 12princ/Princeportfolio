import { createClient } from 'next-sanity';

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

if (!projectId) {
  throw new Error(
    'Missing NEXT_PUBLIC_SANITY_PROJECT_ID. Add it to `.env.local` (Next.js does not load `.env.md`) and restart the dev server.'
  );
}

if (!dataset) {
  throw new Error(
    'Missing NEXT_PUBLIC_SANITY_DATASET. Add it to `.env.local` and restart the dev server.'
  );
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-03-13',
  useCdn: false,
  // Server-only token; undefined in the browser is fine for public dataset reads.
  token: process.env.SANITY_API_TOKEN,
  stega: {
    enabled: process.env.NODE_ENV === 'development',
    studioUrl: '/studio',
  },
});

export function getClient() {
  return client;
}
