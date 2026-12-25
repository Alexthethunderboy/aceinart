import type { SchemaTypeDefinition } from 'sanity'
import artwork from './schemas/artwork'
import contact from './schemas/contact'
import show from './schemas/show'

export const schema: { types: SchemaTypeDefinition[] } = { types: [artwork, show, contact] }
