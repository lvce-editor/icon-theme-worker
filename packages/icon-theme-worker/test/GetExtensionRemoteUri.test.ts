import { test, expect } from '@jest/globals'
import { PlatformType } from '@lvce-editor/constants'
import * as GetExtensionRemoteUri from '../src/parts/GetExtensionRemoteUri/GetExtensionRemoteUri.ts'

test.each([
  {
    expected: '/remote/home/user/.vscode/extensions/my-extension',
    extensionPath: '/home/user/.vscode/extensions/my-extension',
    extensionUri: 'file:///home/user/.vscode/extensions/my-extension',
    name: 'return remote URL for Remote platform with file:// URI',
    platform: PlatformType.Remote,
  },
  {
    expected: '/remote/example.com/extensions/my-extension',
    extensionPath: '/home/user/.vscode/extensions/my-extension',
    extensionUri: 'https://example.com/extensions/my-extension',
    name: 'apply remote path transformation for Remote platform regardless of URI scheme',
    platform: PlatformType.Remote,
  },
  {
    expected: '/remote/Users/user/.vscode/extensions/my-extension',
    extensionPath: '/Users/user/.vscode/extensions/my-extension',
    extensionUri: 'file:///Users/user/.vscode/extensions/my-extension',
    name: 'return remote URL for Electron platform with file:// URI',
    platform: PlatformType.Electron,
  },
  {
    expected: 'https://example.com/extensions/my-extension',
    extensionPath: '/Users/user/.vscode/extensions/my-extension',
    extensionUri: 'https://example.com/extensions/my-extension',
    name: 'return extension URI for Electron platform when not file:// URI',
    platform: PlatformType.Electron,
  },
  {
    expected: '',
    extensionPath: '',
    extensionUri: '',
    name: 'return empty string for Electron platform when both URIs are empty',
    platform: PlatformType.Electron,
  },
  {
    expected: 'https://example.com/extensions/my-extension',
    extensionPath: '/home/user/.vscode/extensions/my-extension',
    extensionUri: 'https://example.com/extensions/my-extension',
    name: 'return extension URI for Web platform',
    platform: PlatformType.Web,
  },
  {
    expected: '/home/user/.vscode/extensions/my-extension',
    extensionPath: '/home/user/.vscode/extensions/my-extension',
    extensionUri: '',
    name: 'return extension path for Web platform when extension URI is empty',
    platform: PlatformType.Web,
  },
  {
    expected: '',
    extensionPath: '',
    extensionUri: '',
    name: 'return empty string when both URIs are empty for Web platform',
    platform: PlatformType.Web,
  },
  {
    expected: '/remote/C:/Users/user/.vscode/extensions/my-extension',
    extensionPath: 'C:\\Users\\user\\.vscode\\extensions\\my-extension',
    extensionUri: 'file:///C:/Users/user/.vscode/extensions/my-extension',
    name: 'handle file:// URIs with Windows-style paths on Electron',
    platform: PlatformType.Electron,
  },
  {
    expected: '/home/user/.vscode/extensions/my-extension',
    extensionPath: '/home/user/.vscode/extensions/my-extension',
    extensionUri: '',
    name: 'return extension path when URI is empty for Electron platform',
    platform: PlatformType.Electron,
  },
  {
    expected: '/remote/home/user/.vscode/extensions/my-extension-v1.0.0',
    extensionPath: '/home/user/.vscode/extensions/my-extension-v1.0.0',
    extensionUri: 'file:///home/user/.vscode/extensions/my-extension-v1.0.0',
    name: 'handle complex file:// URIs with special characters on Remote',
    platform: PlatformType.Remote,
  },
] as const)('getExtensionRemoteUri should $name', ({ expected, extensionPath, extensionUri, platform }) => {
  const result = GetExtensionRemoteUri.getExtensionRemoteUri(extensionUri, extensionPath, platform)
  expect(result).toBe(expected)
})
