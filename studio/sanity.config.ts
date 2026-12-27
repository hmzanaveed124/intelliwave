import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'
const projectId = process.env.SANITY_STUDIO_PROJECT_ID || 'y84t9ngo'
if (!projectId || projectId === '2997lgct') throw new Error('Set a separate Intelliwave Sanity project ID')
export default defineConfig({
  name: 'intelliwave', title: 'Intelliwave Blog', projectId,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool(), visionTool({ defaultApiVersion: '2025-02-19' })],
  schema: { types: schemaTypes },
})
