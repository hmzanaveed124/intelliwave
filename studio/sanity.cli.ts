import {defineCliConfig} from 'sanity/cli'
export default defineCliConfig({
  api: {projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'y84t9ngo', dataset: process.env.SANITY_STUDIO_DATASET || 'production'},
  project: {basePath: '/studio'},
})
