'use client'

import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {dataset, projectId} from './sanity/env'
import {schema} from './sanity/schema'

const newest = (field: string) => [{field, direction: 'desc' as const}]

/** Ace's editing room, served at /studio. */
export default defineConfig({
  title: 'Ace-in-art',
  basePath: '/studio',
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({
      title: 'Edit',
      structure: (S) =>
        S.list()
          .title('Ace-in-art')
          .items([
            S.listItem().id('works').title('Works').child(S.documentTypeList('artwork').title('Works').defaultOrdering(newest('_createdAt'))),
            S.listItem().id('shows').title('Shows').child(S.documentTypeList('show').title('Shows').defaultOrdering(newest('starts'))),
            S.divider(),
            S.listItem().id('contact').title('Contact and links').child(S.document().schemaType('contact').documentId('contact')),
          ]),
    }),
  ],
  // There is one contact record: it can be published and undone, never copied, deleted or made twice.
  document: {
    actions: (prev, {schemaType}) =>
      schemaType === 'contact' ? prev.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action)) : prev,
    newDocumentOptions: (prev) => prev.filter(({templateId}) => templateId !== 'contact'),
  },
})
