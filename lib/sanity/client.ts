import { createClient } from 'next-sanity'
import { apiVersion, dataset, projectId, useCdn } from '../../sanity/env'

/** Reads published content only. It holds no token, so it cannot change anything. */
export const client = createClient({
  apiVersion,
  dataset,
  projectId,
  useCdn,
  perspective: 'published',
  timeout: 8000,
  maxRetries: 1,
})
