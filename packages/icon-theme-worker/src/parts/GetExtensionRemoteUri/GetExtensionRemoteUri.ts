import { PlatformType } from '@lvce-editor/constants'

// TODO for electron use `/file` urls

export const getExtensionRemoteUri = (extensionUri: string, extensionPath: string, platform: number): string => {
  if (platform === PlatformType.Remote || (extensionUri && platform === PlatformType.Electron && extensionUri.startsWith('file://'))) {
    const rest = extensionUri.slice('file://'.length)
    const remoteUrl = `/remote${rest}`
    return remoteUrl
  }
  return extensionUri || extensionPath || ''
}
