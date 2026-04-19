import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '7zp6gyvi',
    dataset: 'production',
  },
  deployment: {
    appId: 'n4valn6doq1kwi6kqvpqb4ll',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
  },
})
