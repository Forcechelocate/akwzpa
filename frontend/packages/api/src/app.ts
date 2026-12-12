// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { fetchAPI } from './client'

export interface VersionInfo {
  version: string
}

export const appApi = {
  version: () => fetchAPI<VersionInfo>('/version'),
}
